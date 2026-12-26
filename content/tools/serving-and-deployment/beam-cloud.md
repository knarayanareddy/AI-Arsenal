---
id: beam-cloud
name: Beam
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Serverless GPU, sandbox and persistent VM platform for AI agents and inference, with BYOC and self-hosted options
url: https://www.beam.cloud/
cost_model: usage-based
pricing_detail: Developer $20/month includes $20 usage; Team $89/month plus usage. Serverless bills per millisecond, H100 on-demand from $4.50/GPU-hr, sandboxes from $0.06/hr; BYOC management fee $0.019/vCPU-hr.
tags:
  - inference
  - serverless
  - cloud
  - efficiency
maturity: production
stack:
  - python
  - typescript
free_tier: false
free_tier_limits: null
self_hostable: true
open_source: false
source_url: null
docs_url: https://docs.beam.cloud/
github_url: null
alternatives:
  - modal
  - runpod
  - cerebrium
  - baseten
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Serverless GPU endpoints, persistent agent VMs, sandboxes and BYOC in one platform; flexible for agents and inference, but plans start at $20/month and there are several primitives to choose from.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You want to deploy a Python inference endpoint with autoscaling GPUs using a CLI and SDK.
  - Your agents need isolated sandboxes or persistent VMs that can pause with their memory intact.
  - You need bring-your-own-cloud or self-hosted deployment so code and data stay in your own environment.
avoid_when:
  - You need a free tier to begin; Beam's paid plans start at $20/month even though usage is metered.
  - You only need a hosted model API; Beam supplies compute and orchestration, not a model catalog.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: beam.cloud pricing and docs.beam.cloud. Independent: AI Sandbox Bench Beam profile (https://aisandboxbench.com/providers/beam) measured 0.41s cold start (2nd of 20) and $9.12 per 1,000 fix-and-test tasks. Plans from $20/mo; serverless and sandboxes. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Beam provides CPU and GPU machines for AI workloads across several forms: serverless inference endpoints, isolated sandboxes, persistent Linux VMs, on-demand whole machines and reserved clusters. It also offers bring-your-own-cloud and self-hosted deployment. Its distinguishing feature is that VMs can pause with memory intact, and sandboxes can be forked from snapshots, which fits long-running agents and code-execution workloads as well as model inference.

## Why It's in the Arsenal

Most serverless GPU platforms focus on request-response inference. Beam covers the adjacent agent infrastructure: a coding agent can keep a persistent VM, run untrusted code in a sandbox, or call a serverless GPU function from the same SDK. Teams that need both model inference and agent execution environments can consolidate vendors, and regulated teams get a BYOC or self-hosted path.

## Key Features

- Serverless GPU inference endpoints billed by the millisecond.
- Persistent Linux VMs and microVMs that can pause, resume and keep memory state.
- Isolated sandboxes for agent code execution, with snapshot and fork support.
- On-demand GPU machines and reserved multi-node clusters with InfiniBand.
- Bring-your-own-cloud deployment in AWS, GCP or Azure, plus a self-hosted product for fully in-VPC operation.
- Python SDK, TypeScript SDK, CLI, task queues, scheduled jobs and web endpoints.
- Integration with coding agents through Beam's MCP server and workspace tools.

## Architecture / How It Works

Beam runs workloads in isolated containers and Firecracker-style microVMs; VMs get their own kernel and can be paused at the memory level. Serverless functions are packaged from Python code or container images and executed on demand behind an HTTPS endpoint, with billing by millisecond while code runs. Persistent VMs bill by the second while running and stop billing compute when paused or stopped. In BYOC mode, the customer's AWS, GCP or Azure account holds the compute, while Beam's control plane orchestrates scheduling, images, networking and secrets for a per-resource management fee.

## Getting Started

Install the CLI, sign in and deploy:

```bash
curl -fsSL https://www.beam.cloud/install | sh
```

The installer opens a browser for authentication and prepares the CLI. From there, deploy a Python function as an autoscaling inference endpoint, or use the `--vm` installation option to create a persistent VM. The docs cover sandboxes, container images, keep-warm settings, GPU selection and BYOC cloud accounts.

## Use Cases

- A coding agent runs untrusted generated code in a disposable sandbox and returns results to the user.
- A long-running agent keeps a persistent VM with its working state paused between sessions.
- A team deploys a custom model as an autoscaling API and runs batch GPU jobs on the same account.
- An enterprise runs Beam workloads in its own cloud account and applies existing cloud credits and network controls.

## Strengths

- Covers inference endpoints, agent VMs, sandboxes and clusters in one platform and SDK.
- Pause-and-resume VMs preserve memory state, which reduces cold-start work for stateful agents.
- BYOC and self-hosted options address data-residency and cloud-commitment requirements.
- No egress charges and no billing for container image loading or server spin-up, according to the pricing FAQ.

## Limitations / When NOT to Use

- No free tier; the Developer plan is $20/month and includes $20 of usage, so evaluation has a small floor cost.
- Several product primitives mean more choices and operational decisions than a single serverless-function service.
- The control plane is still managed by Beam for most deployments, and BYOC adds cloud setup work.
- GPU rates, capacity and plan limits change; check current pricing before budgeting long-running workloads.

## Integration Patterns

- Use a Python function plus `@beam.endpoint` style deploy for an autoscaling inference API, then call it from your application backend.
- Run agent-generated code in a sandbox instead of on the application host, and set timeouts plus resource limits per execution.
- Keep a persistent VM for multi-turn coding agents that need installed dependencies and memory state between turns.
- Configure BYOC with a dedicated cloud account and use Beam's CLI or MCP server for deployment automation.
- Export logs and task status to existing monitoring, and alert on queue delay or failed GPU tasks.

## Resources

- [Beam product page](https://www.beam.cloud/)
- [Beam documentation](https://docs.beam.cloud/)
- [Beam pricing](https://www.beam.cloud/pricing)
- [Beam pricing for AI assistants](https://www.beam.cloud/pricing.md)

## Buzz & Reception

Beam's pricing page quotes customers including Jamie, Frase and Magellan AI; AI Sandbox Bench's independent benchmark measured 0.41s cold starts. No hands-on test was run here.
