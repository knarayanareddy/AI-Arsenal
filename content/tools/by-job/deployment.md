---
id: "deployment"
title: "Deployment Tools"
entry_type: "guide"
section: "tools"
description: "Curated tools for deployment workflows in AI engineering"
tags:
  - llm
  - data
related_entries: []
added_date: "2026-06-13"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

This guide compares tools for the `deployment` job. Use it as a routing page, then open the linked canonical project or tool entry for full details.

## Why It's in the Arsenal

A model becomes a deployment through packaging, and the packaging choice is the one that shows up in code review and in rollback plans. Grouping by this job keeps the bundle, the registry and the hosting decision adjacent, so the platform-lock-in cost is visible before rather than after the first migration.

## Key Features

- Every entry records what the packaging actually pins: environment, weights, GPU and secrets, so the artefact is reviewable rather than implied.
- Managed platforms and self-hosted targets are listed together, because most models pass through both.
- The platform-lock-in cost is stated per entry, which the feature list does not show.

## Architecture / How It Works

The shortlist is derived from the deployment and packaging facets on each tool entry. The comparison axis is what the artefact pins and what the target owns: a bundle you review in git is a review mechanism, while a managed platform removes the cluster work and the configuration options together.

## Getting Started

```bash
# Pick one tool from the shortlist and validate it with a small proof of concept.
```

## Tool Shortlist

### Modal — 🔄

> **TL;DR:** Modal is a candidate for `deployment` workflows. Full details: [Modal](../serving-and-deployment/modal.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Modal](../serving-and-deployment/modal.md)
**Alternatives:** Replicate, Hugging Face Inference Endpoints, AWS Bedrock, Azure AI Studio, Google Vertex AI

### Replicate — 🔄

> **TL;DR:** Replicate is a candidate for `deployment` workflows. Full details: [Replicate](../serving-and-deployment/replicate.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Replicate](../serving-and-deployment/replicate.md)
**Alternatives:** Modal, Hugging Face Inference Endpoints, AWS Bedrock, Azure AI Studio, Google Vertex AI

### Hugging Face Inference Endpoints — 🔄

> **TL;DR:** Hugging Face Inference Endpoints is a candidate for `deployment` workflows. Full details: [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md)
**Alternatives:** Modal, Replicate, AWS Bedrock, Azure AI Studio, Google Vertex AI

### AWS Bedrock — 🔄

> **TL;DR:** AWS Bedrock is a candidate for `deployment` workflows. Full details: [AWS Bedrock](../serving-and-deployment/aws-bedrock.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [AWS Bedrock](../serving-and-deployment/aws-bedrock.md)
**Alternatives:** Modal, Replicate, Hugging Face Inference Endpoints, Azure AI Studio, Google Vertex AI

### Azure AI Studio — 🔄

> **TL;DR:** Azure AI Studio is a candidate for `deployment` workflows. Full details: [Azure AI Studio](../serving-and-deployment/azure-ai-studio.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Azure AI Studio](../serving-and-deployment/azure-ai-studio.md)
**Alternatives:** Modal, Replicate, Hugging Face Inference Endpoints, AWS Bedrock, Google Vertex AI

### Google Vertex AI — 🔄

> **TL;DR:** Google Vertex AI is a candidate for `deployment` workflows. Full details: [Google Vertex AI](../serving-and-deployment/google-vertex-ai.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Google Vertex AI](../serving-and-deployment/google-vertex-ai.md)
**Alternatives:** Modal, Replicate, Hugging Face Inference Endpoints, AWS Bedrock, Azure AI Studio


<!-- AUTO-GENERATED MATCHING TOOLS BELOW — do not edit -->
This table is exhaustive for tools tagged with job = deployment.

| Tool | Phase | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|
| [agentgateway](../serving-and-deployment/agentgateway.md) | serving and deployment | freemium | Yes | Yes | Yes | rust | recommended |
| [Agent Router (formerly Envoy AI Gateway)](../serving-and-deployment/ai-gateway.md) | serving and deployment | open-source | Yes | Yes | Yes | go | recommended |
| [Anyscale](../serving-and-deployment/anyscale.md) | serving and deployment | usage-based | Yes | No | No | python | solid-choice |
| [Apache APISIX AI Gateway](../serving-and-deployment/apache-apisix-ai-gateway.md) | serving and deployment | open-source | Yes | Yes | Yes | polyglot | solid-choice |
| [AWS Bedrock](../serving-and-deployment/aws-bedrock.md) | serving and deployment | usage-based | Yes | No | No | polyglot | recommended |
| [AxonHub](../serving-and-deployment/axonhub.md) | serving and deployment | open-source | Yes | Yes | Yes | go | solid-choice |
| [Microsoft Foundry Agent Service](../orchestration/azure-ai-foundry-agent-service.md) | orchestration | usage-based | No | No | No | polyglot | solid-choice |
| [Azure AI Studio](../serving-and-deployment/azure-ai-studio.md) | serving and deployment | usage-based | Yes | No | No | polyglot | recommended |
| [Baseten](../serving-and-deployment/baseten.md) | serving and deployment | usage-based | No | No | No | python | recommended |
| [Beam AI](../orchestration/beam-ai.md) | orchestration | freemium | Yes | Yes | No | typescript | solid-choice |
| [Beam](../serving-and-deployment/beam-cloud.md) | serving and deployment | usage-based | No | Yes | No | python, typescript | solid-choice |
| [Amazon Bedrock AgentCore Gateway](../serving-and-deployment/bedrock-agentcore-gateway.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [BentoML](../serving-and-deployment/bentoml.md) | serving and deployment | freemium | Yes | Yes | Yes | python | recommended |
| [Bifrost](../serving-and-deployment/bifrost.md) | serving and deployment | freemium | Yes | Yes | Yes | go | solid-choice |
| [Camunda](../orchestration/camunda.md) | orchestration | freemium | Yes | Yes | No | java | solid-choice |
| [Cerebrium](../serving-and-deployment/cerebrium.md) | serving and deployment | usage-based | Yes | No | No | python | use-with-caution |
| [Chutes](../serving-and-deployment/chutes.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Cloudflare AI Gateway](../serving-and-deployment/cloudflare-ai-gateway.md) | serving and deployment | freemium | Yes | No | No | typescript | recommended |
| [Cloudflare Workflows](../orchestration/cloudflare-workflows.md) | orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [Cog (Replicate)](../serving-and-deployment/cog.md) | serving and deployment | open-source | Yes | Yes | Yes | python, go | solid-choice |
| [CubeSandbox](../serving-and-deployment/cubesandbox.md) | serving and deployment | open-source | Yes | Yes | Yes | rust | watching |
| [DBOS](../orchestration/dbos.md) | orchestration | open-source | Yes | Yes | Yes | polyglot | solid-choice |
| [Docker MCP Gateway](../serving-and-deployment/docker-mcp-gateway.md) | serving and deployment | open-source | Yes | Yes | Yes | go | recommended |
| [dstack](../serving-and-deployment/dstack.md) | serving and deployment | open-source | Yes | Yes | Yes | python | solid-choice |
| [Empromptu AI](../orchestration/empromptu-ai.md) | orchestration | freemium | Yes | No | No | python | watching |
| [fal](../serving-and-deployment/fal-ai.md) | serving and deployment | usage-based | No | No | No | python, typescript | solid-choice |
| [Fly.io](../serving-and-deployment/fly-io.md) | serving and deployment | usage-based | Yes | No | No | polyglot | recommended |
| [GMI Cloud](../serving-and-deployment/gmi-cloud.md) | serving and deployment | usage-based | No | No | No | python | solid-choice |
| [Google Vertex AI (Gemini Enterprise Agent Platform)](../serving-and-deployment/google-vertex-ai.md) | serving and deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [GPUStack](../serving-and-deployment/gpustack.md) | serving and deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Hatchet](../orchestration/hatchet.md) | orchestration | freemium | Yes | Yes | Yes | go, python, typescript | solid-choice |
| [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md) | serving and deployment | usage-based | Yes | No | No | python, typescript | recommended |
| [Higress AI Gateway](../serving-and-deployment/higress-ai-gateway.md) | serving and deployment | open-source | Yes | Yes | Yes | polyglot | solid-choice |
| [Inferless](../serving-and-deployment/inferless.md) | serving and deployment | usage-based | Yes | No | No | python | solid-choice |
| [Inngest](../orchestration/inngest.md) | orchestration | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Isolyn](../serving-and-deployment/isolyn.md) | serving and deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Kong AI Gateway](../serving-and-deployment/kong-ai-gateway.md) | serving and deployment | paid | No | Yes | No | polyglot | solid-choice |
| [Koyeb](../serving-and-deployment/koyeb.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [KrakenD AI Gateway](../serving-and-deployment/krakend-ai-gateway.md) | serving and deployment | paid | No | Yes | No | go | solid-choice |
| [KServe](../serving-and-deployment/kserve.md) | serving and deployment | open-source | Yes | Yes | Yes | go, python | solid-choice |
| [KubeAI](../serving-and-deployment/kubeai.md) | serving and deployment | open-source | Yes | Yes | Yes | go | solid-choice |
| [Lambda](../serving-and-deployment/lambda-gpu-cloud.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Mesh-LLM](../serving-and-deployment/mesh-llm.md) | serving and deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Microsoft Copilot Studio](../orchestration/microsoft-copilot-studio.md) | orchestration | usage-based | No | No | No | polyglot | solid-choice |
| [MLServer](../serving-and-deployment/mlserver.md) | serving and deployment | open-source | Yes | Yes | Yes | python | solid-choice |
| [Modal](../serving-and-deployment/modal.md) | serving and deployment | usage-based | No | No | No | python | recommended |
| [Northflank](../serving-and-deployment/northflank.md) | serving and deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [NVIDIA NIM](../serving-and-deployment/nvidia-nim.md) | serving and deployment | paid | Yes | Yes | No | python, cpp | solid-choice |
| [Obot](../serving-and-deployment/obot.md) | serving and deployment | freemium | Yes | Yes | Yes | go | solid-choice |
| [OpenAI Agents API](../orchestration/openai-agents-api.md) | orchestration | usage-based | No | No | No | python, typescript | watching |
| [OpenPond](../model-layer/openpond.md) | model layer | usage-based | Yes | Yes | Yes | typescript | solid-choice |
| [OpenVINO Model Server (OVMS)](../serving-and-deployment/openvino-model-server.md) | serving and deployment | open-source | Yes | Yes | Yes | cpp | solid-choice |
| [OpenWork](../orchestration/openwork.md) | orchestration | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [OVHcloud AI Endpoints](../serving-and-deployment/ovhcloud-ai-endpoints.md) | serving and deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [Parasail](../serving-and-deployment/parasail.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Partite Mesh](../orchestration/partite-mesh.md) | orchestration | open-source | Yes | Yes | Yes | go | watching |
| [Pipedream Connect](../orchestration/pipedream-connect.md) | orchestration | freemium | Yes | No | No | polyglot | solid-choice |
| [Porter](../serving-and-deployment/porter.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Prime Intellect](../model-layer/prime-intellect.md) | model layer | usage-based | No | No | No | python | solid-choice |
| [Qovery](../serving-and-deployment/qovery.md) | serving and deployment | freemium | Yes | No | No | polyglot | solid-choice |
| [QuCelerate AI Gateway](../serving-and-deployment/qucelerate-ai-gateway.md) | serving and deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Railway](../serving-and-deployment/railway.md) | serving and deployment | usage-based | Yes | No | No | polyglot | recommended |
| [RamaLama](../serving-and-deployment/ramalama.md) | serving and deployment | open-source | Yes | Yes | Yes | python | solid-choice |
| [Ray Serve](../serving-and-deployment/ray-serve.md) | serving and deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Replicate](../serving-and-deployment/replicate.md) | serving and deployment | usage-based | No | No | No | python, typescript | solid-choice |
| [Requesty](../serving-and-deployment/requesty.md) | serving and deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [Restate](../orchestration/restate.md) | orchestration | freemium | Yes | Yes | No | rust, typescript, java | solid-choice |
| [Retool Agents](../orchestration/retool-agents.md) | orchestration | usage-based | Yes | Yes | No | typescript | solid-choice |
| [RunAnywhere SDKs](../serving-and-deployment/runanywhere-sdks.md) | serving and deployment | open-source | Yes | Yes | Yes | cpp | solid-choice |
| [RunPod](../serving-and-deployment/runpod.md) | serving and deployment | usage-based | No | No | No | python, polyglot | solid-choice |
| [SaladCloud](../serving-and-deployment/saladcloud.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Salesforce Agentforce](../orchestration/salesforce-agentforce.md) | orchestration | usage-based | Yes | No | No | polyglot | solid-choice |
| [Scuro](../serving-and-deployment/scuro.md) | serving and deployment | open-source | Yes | Yes | Yes | go | watching |
| [Sim](../orchestration/sim.md) | orchestration | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [SkyPilot](../serving-and-deployment/skypilot.md) | serving and deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Stack AI](../orchestration/stack-ai.md) | orchestration | freemium | Yes | Yes | No | typescript | solid-choice |
| [Tencent Cloud AI Gateway](../serving-and-deployment/tencent-cloud-ai-gateway.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
| [ToolHive](../serving-and-deployment/toolhive.md) | serving and deployment | open-source | No | Yes | Yes | go | watching |
| [Tray.ai](../orchestration/tray-ai.md) | orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [Trigger.dev](../orchestration/trigger-dev.md) | orchestration | freemium | Yes | Yes | Yes | typescript, python | solid-choice |
| [NVIDIA Dynamo-Triton (formerly Triton Inference Server)](../serving-and-deployment/triton-inference-server.md) | serving and deployment | open-source | Yes | Yes | Yes | cpp, python | recommended |
| [TrueFoundry MCP Gateway](../serving-and-deployment/truefoundry-mcp-gateway.md) | serving and deployment | freemium | Yes | Yes | No | polyglot | solid-choice |
| [Tyk AI Gateway](../serving-and-deployment/tyk-ai-gateway.md) | serving and deployment | freemium | Yes | Yes | Yes | go | solid-choice |
| [Vercel](../serving-and-deployment/vercel.md) | serving and deployment | freemium | Yes | No | No | typescript | best-in-class |
| [Vercel AI Gateway](../serving-and-deployment/vercel-ai-gateway.md) | serving and deployment | usage-based | Yes | No | No | typescript | solid-choice |
| [Vercel Workflows](../orchestration/vercel-workflows.md) | orchestration | usage-based | Yes | No | No | typescript, python | solid-choice |
| [Vertex AI Agent Engine](../orchestration/vertex-ai-agent-engine.md) | orchestration | usage-based | Yes | No | No | polyglot | solid-choice |
| [IBM watsonx Orchestrate](../orchestration/watsonx-orchestrate.md) | orchestration | paid | No | No | No | polyglot | solid-choice |
| [Windmill](../orchestration/windmill.md) | orchestration | freemium | Yes | Yes | Yes | python, typescript, go | solid-choice |
| [Zettabyte zSUITE](../serving-and-deployment/zettabyte.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
<!-- AUTO-GENERATED MATCHING TOOLS ABOVE — do not edit -->

## Use Cases

1. **Scenario**: you have a model artifact and need to decide how it becomes a versioned, rollback-able deployment.
2. **Scenario**: you are choosing between a managed platform and your own cluster, and want the operational difference stated plainly.
3. **Scenario**: you need container packaging for a model that has environment, GPU and weight requirements, and want them pinned rather than implied.

## Strengths

- Groups packaging tools separately from hosting platforms, because you often need one of each.
- States the platform-lock-in cost of the managed options, which is the part not visible in the pricing.
- Emphasises that a bundle reviewable in git is a review and audit mechanism, not just a packaging convenience.

## Limitations / When NOT to Use

- Deployment tooling decides how much of your runtime you control; a managed platform removes the cluster work and the configuration options with it.
- GPU configuration, secrets and autoscaling are usually the platform's responsibility, which means reproducing the environment elsewhere is your problem.
- A package format that is a directory is easy to review in git, which is the underrated reason to prefer one.

## Integration Patterns

- Link a deployment tool here from any project entry that has a Dockerfile or a serving config, so the packaging story is documented once.
- When a serving-and-deployment build example exists, reference it from the tool entries involved.

## Resources

- [Modal](../serving-and-deployment/modal.md)
- [Replicate](../serving-and-deployment/replicate.md)
- [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md)
- [AWS Bedrock](../serving-and-deployment/aws-bedrock.md)
- [Azure AI Studio](../serving-and-deployment/azure-ai-studio.md)
- [Google Vertex AI](../serving-and-deployment/google-vertex-ai.md)

## Buzz & Reception

This page is maintained as a curated shortlist, not a popularity ranking.

---
*Last reviewed: 2026-06-13 by @maintainer*
