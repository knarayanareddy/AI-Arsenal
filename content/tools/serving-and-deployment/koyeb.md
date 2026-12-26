---
id: koyeb
name: Koyeb
type: tool
job:
  - production-serving
  - deployment
description: Serverless cloud for apps, sandboxes and GPU inference, with per-second billing, global regions and scale-to-zero
url: https://www.koyeb.com/
cost_model: usage-based
pricing_detail: Pro is $29/month plus compute, Scale is $299/month plus compute and Enterprise starts at $1,000/month. Compute and GPUs bill by the second; example A100 GPU instances are $1.60/hour.
tags:
  - inference
  - serverless
  - cloud
  - efficiency
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://www.koyeb.com/docs
github_url: null
alternatives:
  - railway
  - vercel
  - modal
  - runpod
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Simple serverless platform for containers, APIs and GPU inference with scale-to-zero; no free compute tier and the move to Mistral AI are reasons to check long-term fit before standardizing.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You want to deploy a container or Git repository as an autoscaling service, with optional GPU instances, without managing Kubernetes.
  - You need scale-to-zero, per-second billing and multiple regions for web APIs, agents or inference services.
  - You want sandboxes, Postgres and light infrastructure-as-code support in the same platform as application hosting.
avoid_when:
  - You need a free compute tier; paid plans begin at $29/month plus usage.
  - You need Kubernetes-level control, custom GPU scheduling or a fully self-hosted platform.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: koyeb.com/pricing and docs; banner states joining Mistral AI. Independent: C9 Group review (https://c9group.dev/en/articles/koyeb-european-cloud-review) confirms per-second billing, $29/mo Pro floor for new users, H100 $2.50/hr and scale-to-zero. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Koyeb is a developer-oriented serverless cloud for deploying applications, APIs, sandboxes and GPU inference. It builds from Git repositories or container images, runs services on autoscaling VMs backed by bare-metal servers, and bills compute by the second. The platform also provides serverless Postgres, volumes, sandboxes and infrastructure-as-code integrations. Its pricing page states that Koyeb is joining Mistral AI.

## Why It's in the Arsenal

For small AI teams, a full Kubernetes cluster is often more operational overhead than a model API or web service justifies. Koyeb sits between a simple PaaS and a GPU cloud: Git or Docker deploys, scale-to-zero, global regions and GPU instance choices from RTX cards to H100 and B200. It is a practical option for hosting an inference wrapper, an agent API or the supporting web service beside it.

## Key Features

- Git and Docker deployments, prebuilt images, monorepos and private registries.
- Autoscaling, scale-to-zero, manual scaling, health checks and high-availability options.
- GPU instances including RTX-A6000, L40S, A100, H100, H200 and B200, plus Tenstorrent n300s.
- Sandboxes for isolated code execution and serverless Postgres, volumes and snapshots.
- Global edge network, domains, TCP proxy, metrics and log export.
- CLI, API, Terraform and Pulumi support, plus a deploy button.

## Architecture / How It Works

A Koyeb service is built from a Git repository or container image and scheduled as an autoscaling group of secure VMs on bare-metal servers. Incoming requests pass through Koyeb's edge network to a healthy instance; autoscaling adjusts instance count and scale-to-zero removes idle capacity. GPU services follow the same deployment model but attach GPU-bearing instances and bill by the second. Sandboxes run isolated workloads, while serverless Postgres and volumes provide state next to stateless services. Code and build logs stay in the deployment record for rollbacks.

## Getting Started

Create a Koyeb account and a project, then create a service from a Git repository or a prebuilt container image. Select the instance type or GPU class, region and scaling configuration. Koyeb builds the image, deploys a public endpoint and supplies logs and metrics. Configuration can also be checked into Terraform or Pulumi, and the CLI supports local workflows. Start with a small CPU or GPU instance to measure cold-start and traffic behavior before moving production workloads.

## Use Cases

- Hosting a FastAPI wrapper around an LLM or embedding model with scale-to-zero during quiet periods.
- Running a GPU-backed inference service on A100 or H100 instances without a Kubernetes cluster.
- Deploying an agent API alongside a managed Postgres database and sandbox workers.
- A startup ships a web app and inference backend on one platform with per-second billing.

## Strengths

- Low-friction Git and Docker deployments, with health checks, autoscaling and rollback.
- Broad instance selection covers CPU web services and several GPU generations.
- Scale-to-zero and per-second billing avoid idle charges for low-traffic services.
- Extras such as sandboxes, Postgres, volumes and Terraform reduce the number of separate vendors.

## Limitations / When NOT to Use

- No free compute tier; the Pro plan starts at $29/month plus compute, which excludes hobby-only budgets.
- It is a managed platform, so teams needing self-hosted control or Kubernetes operators should look elsewhere.
- GPU availability and pricing depend on the selected instance type and region; high-end capacity may require reservation.
- Koyeb is joining Mistral AI; teams should confirm product roadmap, support and portability plans before committing long-term.

## Integration Patterns

- Put a model-serving container on a GPU service and keep the public gateway on a CPU service with autoscaling.
- Use scale-to-zero for internal tools and a minimum replica count for latency-sensitive production endpoints.
- Connect managed Postgres for application metadata and object storage for model outputs.
- Manage environments through Terraform or Pulumi and keep secrets in Koyeb's secret store.
- Add health-check endpoints and export logs and metrics to the existing observability stack.

## Resources

- [Koyeb product page](https://www.koyeb.com/)
- [Koyeb documentation](https://www.koyeb.com/docs)
- [Koyeb pricing](https://www.koyeb.com/pricing)
- [Koyeb GPU benchmarks](https://www.koyeb.com/docs/hardware/gpu-benchmarks)

## Buzz & Reception

Koyeb's pricing page states that it is joining Mistral AI; C9 Group's independent review confirms per-second billing, the Pro plan floor, H100 pricing and scale-to-zero ([C9 Group](https://c9group.dev/en/articles/koyeb-european-cloud-review)). No hands-on test was run here.
