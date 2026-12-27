---
id: dstack
name: dstack
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Open-source control plane for provisioning GPU fleets and running dev environments, tasks and services across clouds and Kubernetes
url: https://dstack.ai/
cost_model: open-source
pricing_detail: Self-hosted dstack is open source under MPL-2.0. dstack Sky is a hosted service with per-GPU cloud pricing, and dstack Factory is a commercial multi-tenant stack.
tags:
  - inference
  - orchestration
  - self-hosted
  - cloud
  - kubernetes
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: The self-hosted dstack server is free and open source; cloud GPUs and hosted Sky or commercial Factory offerings are billed separately.
self_hostable: true
open_source: true
source_url: https://github.com/dstackai/dstack
docs_url: https://dstack.ai/docs/
github_url: https://github.com/dstackai/dstack
alternatives:
  - skypilot
  - ray-serve
  - runpod
  - modal
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Open-source orchestration across GPU clouds, Kubernetes and on-prem for dev environments, tasks and services; strong for portable infrastructure-as-code, but it is not a model server.
status: active
phase: serving-and-deployment
audience:
  - production
  - research
best_when:
  - You need one control plane across several GPU clouds, Kubernetes clusters, VMs or bare-metal servers.
  - You want declarative YAML configurations and a CLI for dev environments, training tasks and long-running services.
  - You want a self-hosted open-source option or a hosted service (dstack Sky) without locking workloads to one cloud.
avoid_when:
  - You want a ready-made model API with autoscaling and token billing; dstack provisions infrastructure and you still operate the model server.
  - Your team only uses one cloud and has no need for a separate orchestration layer or YAML configuration model.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official dstack.ai/docs checked; GitHub MPL-2.0. Independent: MakerStack review (https://makerstack.co/reviews/dstack-review discloses featured-placement and affiliate funding) scores 7.3/10: approachable declarative GPU orchestration, smaller ecosystem and weaker cost arbitrage than SkyPilot. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

dstack is an open-source control plane for GPU provisioning and orchestration. It can allocate capacity across multiple GPU clouds, Kubernetes clusters, VMs and bare-metal servers, then run dev environments, tasks and services from configuration files. It is self-hosted under MPL-2.0, with hosted dstack Sky and commercial dstack Factory offerings. The repository describes it as a unified orchestration layer for AI workloads on heterogeneous accelerators.

## Why It's in the Arsenal

GPU capacity is fragmented across providers, and moving a workload often means rewriting scripts for each cloud. dstack gives teams a declarative layer over those backends: define resources in a YAML file, apply it, and let the scheduler choose a cloud or cluster. It also handles dev environments and long-running services, not only batch jobs, which makes it a useful comparison to SkyPilot and Ray for teams building portable inference infrastructure.

## Key Features

- Backends across GPU clouds, Kubernetes and on-prem clusters.
- Fleets for provisioning and managing clusters across backends.
- Dev environments, tasks and services defined as YAML and applied with `dstack apply`.
- CLI and HTTP API, plus presets, volumes, gateways, projects, secrets, metrics and events.
- Spot and on-demand provisioning with price and resource visibility in the CLI.
- Self-hosted server, hosted dstack Sky, and commercial dstack Factory for multi-tenant AI factories.

## Architecture / How It Works

A dstack server stores project configuration, backend credentials and run definitions. When a user applies a YAML configuration, the scheduler queries configured backends for available capacity, provisions instances or connects to Kubernetes, and launches the workload. Fleets can be pre-provisioned clusters; tasks and services are scheduled onto fleets or ad hoc capacity. Gateways expose services, volumes provide storage and secrets are injected at runtime. Because the server is self-hosted, control metadata stays with the team unless dstack Sky is used.

## Getting Started

Install the server and CLI, then start the control plane:

```bash
pip install "dstack[all]" -U
dstack server
```

Configure the cloud or Kubernetes backends in `~/.dstack/server/config.yml`, add the server and project in the CLI, then apply a configuration such as `dstack apply -f .dstack.yml`. The quickstart walks through a dev environment, task and service; the CLI supports `dstack ps`, `dstack logs` and `dstack stop` for operations.

## Use Cases

- A research team compares spot prices across clouds for fine-tuning and batch jobs.
- A platform team provides self-service GPU dev environments and scheduled tasks on existing Kubernetes or cloud accounts.
- An inference team runs a long-lived model service with a gateway across multiple GPU backends.
- A company builds a multi-tenant GPU platform with dstack Factory rather than integrating clouds itself.

## Strengths

- Backend-neutral YAML configurations reduce provider lock-in for GPU workloads.
- Covers dev environments, batch tasks and long-running services in one control plane.
- Self-hosted server keeps orchestration state and credentials inside the organization.
- Active open-source project with a small CLI surface and clear config model.

## Limitations / When NOT to Use

- dstack is infrastructure orchestration, not an inference server; model serving frameworks, API gateways and token billing must be added separately.
- The self-hosted server needs someone to operate it and manage backend credentials, upgrades and networking.
- Multi-cloud capacity is heterogeneous, so performance and image compatibility vary by backend.
- Hosted Sky and Factory pricing is separate and not fully published; compare with self-hosting before committing.

## Integration Patterns

- Use a fleet configuration for a stable GPU pool and a service configuration for an always-on inference endpoint.
- Run vLLM or SGLang inside a dstack service and expose it through a dstack gateway or an external load balancer.
- Use tasks for fine-tuning and embedding batches, then write artifacts to shared object storage.
- Keep cloud credentials in backend config or a secret manager, and restrict project access through server users.
- Monitor GPU utilization and price in the CLI and metrics, then tune spot versus on-demand placement per workload.

## Resources

- [dstack product page](https://dstack.ai/)
- [dstack documentation](https://dstack.ai/docs/)
- [dstack quickstart](https://dstack.ai/docs/quickstart/)
- [dstack GitHub repository](https://github.com/dstackai/dstack)

## Buzz & Reception

dstack publishes documentation, case studies and GitHub activity; MakerStack's review (which discloses featured-placement and affiliate funding) scores it 7.3/10. No hands-on test was run here.
