---
id: agentevals
name: AgentEvals
version_tracked: null
artifact_type: library
category: evaluation
subcategory: evaluation
description: "Evaluators for agent trajectories, including strict, unordered, subset, and LLM-as-judge checks on tool-call paths"
github_url: "https://github.com/langchain-ai/agentevals"
license: MIT
primary_language: Python
org_or_maintainer: LangChain
tags: [evaluation, agents, tool-use, llm]
maturity: beta
cost_model: open-source
github_stars: 780
github_stars_last_30d: 3
trending_score: 30
last_commit: "2026-12-14"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "The trajectory-focused sibling of OpenEvals, grading the sequence of messages and tool calls an agent produced rather than only its final answer."
best_for:
  - "You need to verify that an agent called the right tools with the right arguments, in a strict, unordered, subset, or superset order."
  - "You want an LLM-as-judge evaluator for full agent trajectories, including LangGraph graph trajectories, alongside deterministic matching."
  - "You want trajectory checks that run in Python pytest or TypeScript Vitest and Jest suites."
avoid_if:
  - "You only need to score final answers; OpenEvals is the smaller, more direct package."
  - "You need a full benchmark harness, sandboxed environments, and leaderboard; use Harbor, AgentCompass, or Inspect Evals."
  - "Your agent does not emit OpenAI-style message and tool-call traces; add tracing or normalise outputs first."
upstream_dependencies: []
downstream_consumers: []
alternatives: [openevals, agentcompass, inspect-evals]
integrates_with: [openevals, langgraph]
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: langchain-ai/agentevals README; trajectory match modes, LLM-as-judge, graph trajectories and Python/TypeScript packages confirmed (MIT, 777 stars). Independent: Ozer Cem Kelahmet hands-on (https://www.ozercemkelahmet.com/articles/agent-evaluation-trajectories-judges-benchmarks) runs agentevals matching modes and an LLM judge. No run here."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

AgentEvals is a library of evaluators for agent trajectories, meaning the intermediate messages, tool calls, and tool results produced while an agent works. It supports deterministic trajectory matching in strict, unordered, subset, and superset modes, argument-matching options for tool calls, and LLM-as-judge evaluators for full trajectories. It also handles LangGraph graph trajectories. Packages are published for Python and TypeScript.

## Why it's in the Arsenal

An agent can produce the right final answer while taking a wasteful, unsafe, or non-reproducible path. Final-answer evals miss that. AgentEvals targets the gap with reusable checks on the trajectory itself: did the agent call the expected tools, pass valid arguments, and stay within the intended path? That makes it the agent-specific companion to OpenEvals and a useful building block before adopting a full harness such as Harbor or AgentCompass. It works at unit-test granularity, so teams can start without a benchmark platform.

## Architecture

A trajectory is represented as a list of OpenAI-style messages with assistant tool-call entries and tool-result messages. Deterministic evaluators compare that list with a reference trajectory using strict, unordered, subset, or superset semantics, and can apply different matching modes to tool arguments. The LLM-as-judge path uses a prompt such as a trajectory-accuracy rubric and a configurable model to grade the trajectory as a whole. Separate evaluators handle graph trajectories from LangGraph-style runs. Results can be used inside pytest, Vitest, or Jest, or logged to an evaluation platform when paired with LangSmith tooling. Like OpenEvals, the library supplies evaluators rather than storing datasets or orchestrating agent execution.

## Ecosystem Position

AgentEvals overlaps with [OpenEvals](./openevals.md), which evaluates general application outputs, and with agent harnesses such as [Harbor](./harbor.md) and [AgentCompass](./agentcompass.md), which run agents inside benchmark environments and collect full traces. The distinction is scope: AgentEvals grades a trajectory you already captured, while harnesses also create tasks, sandboxes, and leaderboards. It complements [LangGraph](../frameworks/langgraph.md) by understanding graph-shaped runs, and it compares with [Inspect Evals](./inspect-evals.md) when you want prebuilt, maintained benchmark tasks instead of custom trajectory assertions. It is not a dataset or reporting product by itself.

## Getting Started

Install the Python package, or the TypeScript package with its peer dependency:

```bash
pip install agentevals
# TypeScript: npm install agentevals @langchain/core
```

```python
from agentevals.trajectory.llm import create_trajectory_llm_as_judge, TRAJECTORY_ACCURACY_PROMPT

evaluator = create_trajectory_llm_as_judge(prompt=TRAJECTORY_ACCURACY_PROMPT, model="openai:o3-mini")
result = evaluator(outputs=trajectory_messages)
```

Replace the example model and the sample trajectory with your own; see the README for matching-mode examples and pytest or Vitest integration.

## Key Use Cases

1. **Tool-call regression tests**: assert that a fixed prompt still triggers the expected tool sequence after a prompt, model, or framework change.
2. **Argument validation**: use strict or unordered matching with tool-argument modes to check parameters such as city, date, or identifiers.
3. **LLM-graded trajectory quality**: score whether a trajectory reached the answer through a reasonable path when no exact reference path exists.
4. **LangGraph graph evaluation**: evaluate multi-node graph runs using graph trajectory evaluators instead of flattening messages manually.

## Strengths

- Focuses on intermediate agent behaviour, catching wrong tool calls and inefficient paths that final-answer evals miss.
- Multiple deterministic matching modes plus LLM-as-judge cover both exact assertions and fuzzy trajectory quality.
- Python and TypeScript packages fit common application stacks, and graph trajectory support matches LangGraph.
- Small, MIT-licensed library from LangChain with active maintenance and a clear conceptual companion in OpenEvals.

## Limitations

- Requires agents to emit OpenAI-style message and tool-call structures; custom trace formats must be converted first.
- LLM-as-judge trajectory scoring adds model cost, latency, and variance, and generic prompts still need calibration for your domain.
- It does not supply benchmark datasets, sandboxed environments, leaderboards, or experiment dashboards.
- Deterministic matching can be brittle when an agent has several valid paths; unordered, subset, and judge modes mitigate but do not remove that issue.
- The package focuses on trajectory checks; final-answer quality, retrieval quality, and cost belong to other tools.

## Relation to the Arsenal

AgentEvals is the trajectory-grading library paired with [OpenEvals](./openevals.md) for final outputs. Use [Harbor](./harbor.md) or [AgentCompass](./agentcompass.md) when you need environments and benchmarks, and [Inspect Evals](./inspect-evals.md) when you want maintained prebuilt evaluations. It integrates with agent frameworks such as [LangGraph](../frameworks/langgraph.md).

## Resources

- [GitHub repository](https://github.com/langchain-ai/agentevals)
- [AgentEvals README and quickstart](https://github.com/langchain-ai/agentevals#quickstart)
- [OpenEvals](https://github.com/langchain-ai/openevals)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
