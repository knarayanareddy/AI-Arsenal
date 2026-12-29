---
id: testkube
name: Testkube
type: tool
job:
  - evaluation
  - monitoring
description: Kubernetes testing platform whose 2.16 release adds LLM-judge evals for AI agent answers, MCP identity, skills and A2A testing
url: https://testkube.io/
cost_model: freemium
pricing_detail: "Open-source Runner free; Pro $700/mo per runner agent; AI Sessions add-ons $199/mo (200) and $499/mo (500); Enterprise custom."
tags:
  - evaluation
  - agents
  - kubernetes
  - monitoring
  - new-arrival
maturity: production
stack:
  - go
free_tier: true
free_tier_limits: "Open-source Runner is free in standalone mode; commercial Control Plane, AI Agents and AI Sessions require paid plans."
self_hostable: true
open_source: true
source_url: https://github.com/kubeshop/testkube
docs_url: https://docs.testkube.io/articles/ai-agent-evals
github_url: https://github.com/kubeshop/testkube
alternatives:
  - promptfoo
  - deepchecks
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Mature Kubernetes test platform; agent evals fit teams already using Testkube, while standalone LLM eval buyers have lighter dedicated tools."
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - "Your engineering team already runs Testkube on Kubernetes and wants AI agent answer quality in the same test and release-governance surface as workloads and API tests."
  - "You need judge-model scores for every agent turn with configurable sampling, pass thresholds and the ability to warn about or disable an agent that keeps failing."
  - "You need MCP tool calls to act with the chatting user's identity and land in an audit log, rather than sharing one all-powerful service credential across agents."
avoid_when:
  - "You are not on Kubernetes and only want to run LLM evals on a laptop; a standalone harness such as promptfoo or DeepEval is a much shorter path."
  - "You need the AI agent evals and AI Agents in the open-source build, because those features belong to Testkube's commercial Pro and Enterprise offerings."
  - "You want a synchronous judge that blocks an answer before it reaches the user; in Testkube the answer is delivered first and judging happens asynchronously."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: testkube.io/blog December 2026 release (2026-12-08), docs AI Agent Evals, pricing and GitHub kubeshop/testkube (1,695 stars, pushed 2026-12-26). Changelog lists v2.16.0 dated 2026-11-27; window event is the Dec 8 release post. No hands-on run."
buzz_sources: []
---

## Overview

Testkube is a Kubernetes testing platform that runs tests as workflows inside a cluster. Its December 2026 release, published as a blog on 2026-12-08 and documented for version 2.16.0, adds a governance layer for AI agents. Evals ask a judge model to score an agent's answers on helpfulness, groundedness, context relevance and hallucination, show pass and fail results over time, and can warn about or disable an agent whose turns keep failing. The release also adds identity-aware MCP server sign-in through an identity provider, an audit trail for agent calls, reusable Skills, A2A access and a GitLab integration. The Runner is open source; the Control Plane and AI agent features are commercial.

## Why It's in the Arsenal

Many agent evaluation products start from the prompt or the trace. Testkube starts from the release pipeline: tests already run in Kubernetes, and agent quality becomes another scored signal on the same control plane. The async design is also a concrete tradeoff worth recording. Testkube does not hold back an answer while the judge runs; the member gets the response, and the judge's score is stored with the turn afterwards. That keeps latency off the user path but allows a failed answer to reach a production user before the warning or disable threshold triggers. For teams already running Testkube, this is a useful extension; for a small team that only wants offline LLM evals, it is more platform than needed.

## Key Features

- AI Agent Evals: a judge model scores turns on helpfulness, groundedness, context relevance and hallucination, each from 0 to 1, with a pass mark applied to every check.
- Asynchronous judging with configurable turn sampling; scores are stored with the turn and shown in an Evals tab with pass counts and failure reasons.
- Warn and disable thresholds based on failed turns, so an agent that keeps failing can be paused rather than only flagged in a dashboard.
- Judge token usage counts in the same token limits as the agent's chat, making the eval cost visible to the environment owner.
- Identity-aware MCP servers: agents sign in through the identity provider and act with the chatting user's permissions, with tool calls written to the audit log.
- Skills for sharing team conventions, A2A access for delegated testing, and a GitLab integration that returns results on merge requests.

## Architecture / How It Works

Testkube separates a Runner from a Control Plane. The Runner runs test workflows in the customer's Kubernetes cluster; the Control Plane coordinates test definitions, runs, insights and integrations. AI agents and their chats are managed in the platform; when an environment admin enables Evals for an agent, each sampled chat turn is sent after the answer is delivered to a judge model. The judge reads the question, the answer and what the agent's tools returned, then scores the turn on the checks that apply and stores the scores with the turn. Thresholds accumulate failed turns and can trigger a warning or disable the agent. MCP servers use the identity provider so the agent does not hold one shared credential, and the platform records tool calls in an audit trail. AI Agents and Evals are part of the commercial offering, while the open-source Runner runs Test Workflows in standalone mode.

## Getting Started

The standalone Runner is a Helm chart in the Kubernetes cluster. The installation documentation shows the repository and release commands:

```bash
helm repo add kubeshop https://kubeshop.github.io/helm-charts
helm repo update
helm upgrade --install testkube kubeshop/testkube \
  --create-namespace \
  --namespace testkube
```

The CLI path is `testkube init`; a commercial Control Plane is required for AI Agents, AI Sessions and their Evals. After configuring an agent, an Environment admin opens the agent's Evals tab and turns judging on. Start with a low sampling share and one check, review the stored turns and judge reasons, then add thresholds only after the pass mark matches your own examples.

## Use Cases

1. **Agent quality regression in CI**: run a set of agent chats and score answers for groundedness and hallucination as part of a release pipeline, alongside API and infrastructure test workflows.
2. **Production answer monitoring**: sample live agent turns and watch pass rates over time; a drop in groundedness can warn the owner or pause the agent before more bad answers accumulate.
3. **Identity-aware tool access**: an agent calling an internal MCP server signs in as the chatting user through the identity provider, and the audit log shows which user's permissions were used.
4. **Team knowledge in agent tests**: Skills store shared testing conventions so an agent creates or fixes tests consistently across teams.
5. **Delegated testing from another agent**: A2A access lets an external agent hand a testing request to Testkube and receive the result.

## Strengths

- Fits an existing Kubernetes test platform: agent evals share the cluster, Runner and release process that teams already operate instead of adding a separate SaaS control plane.
- The eval design names four concrete checks (helpfulness, groundedness, context relevance, hallucination) and exposes the failed turns and judge reasons rather than a single opaque score.
- Judge tokens count toward existing token limits, so enabling evals does not create an untracked second model bill.
- Identity-aware MCP calls and an audit trail answer a real agent-governance gap: agents can use a user's permissions without sharing one privileged key.

## Limitations / When NOT to Use

- AI Agents and Evals are commercial features in the Pro and Enterprise offerings. The open-source Runner can run Test Workflows, but it does not give you the Control Plane, AI agent chats or their Evals for free.
- Kubernetes is a hard prerequisite. A team without a cluster pays a large operational cost for a feature that a local evaluation harness can cover more simply.
- Judging is asynchronous. The answer is never held back for the judge, so a failing turn can reach the user before the warning or disable threshold fires. Use a pre-release test gate for blocking checks and treat online evals as detection, not prevention.
- The judge model adds token cost and its own errors. Helpfulness, groundedness, context relevance and hallucination are model-scored signals; they should be calibrated on reviewed turns before they control an agent's availability.
- The release history is a little confusing: the public release blog is dated 2026-12-08, while the documentation changelog lists v2.16.0 on 2026-11-27. The window event recorded for this entry is the 2026-12-08 post. No hands-on run was performed.

## Integration Patterns

- **Cluster-native eval gate**: add an agent test workflow to the Runner and run it on merge requests, while a separate online eval samples live turns. The pre-release workflow supplies a blocking check; the online eval watches production.
- **Identity propagation**: connect MCP servers to the identity provider so agent calls carry the chatting user's permissions. Verify that tool calls appear in the audit log and that a user without permission is denied, not silently elevated.
- **Token budgeting**: include judge tokens in the environment's token limits and model usage review. Estimate judge cost from the sample share and the four checks before enabling evals on a busy agent.
- **Comparison**: promptfoo is an open-source, local-first eval and red-team CLI; DeepEval is a pytest-shaped Python eval library; LangSmith integrates tracing, datasets and online evaluators. Testkube is heavier and Kubernetes-native, and it differentiates on testing workflows, skills, A2A and identity-aware MCP access rather than on being the fastest way to write an LLM eval.

## Resources

- [Testkube](https://testkube.io/)
- [December 2026 release blog, 2026-12-08](https://testkube.io/blog/december-2026-ai-agent-evals)
- [Evals for AI Agents documentation](https://docs.testkube.io/articles/ai-agent-evals)
- [Testkube changelog](https://docs.testkube.io/changelog)
- [Testkube pricing](https://testkube.io/pricing)
- [GitHub repository](https://github.com/kubeshop/testkube)

## Buzz & Reception

Testkube published its December 2026 release post on 2026-12-08, and the documentation changelog lists v2.16.0 with AI Agent Evals, Skills, A2A and audit features on 2026-11-27. The GitHub repository had 1,695 stars and a push on 2026-12-26 when checked on 2026-12-28. The release received secondary coverage, including an AI-Native QA Weekly summary on 2026-12-14. No independent hands-on review of the Evals feature was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
