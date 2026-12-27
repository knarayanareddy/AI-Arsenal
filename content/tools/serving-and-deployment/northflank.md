---
id: northflank
name: Northflank
type: tool
job:
  - production-serving
  - deployment
description: PaaS for containers, jobs, databases and GPU workloads on managed cloud or bring-your-own-cloud clusters
url: https://northflank.com/
cost_model: usage-based
pricing_detail: Sandbox is free with 2 services, 2 jobs, 1 database and up to $20/month resources (payment method required). Pay as you go from $0.01667/vCPU-hour, billed per second; Enterprise custom.
tags:
  - inference
  - cloud
  - efficiency
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Sandbox includes 2 services, 2 jobs, 1 database, up to $20/month of resources on Northflank Cloud and 1 BYOC cluster up to 12 vCPU and 48 GB; a payment method is required.
self_hostable: false
open_source: false
source_url: null
docs_url: https://northflank.com/docs
github_url: null
alternatives:
  - railway
  - vercel
  - koyeb
  - runpod
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: PaaS with a free Sandbox, GPU workloads, databases and BYOC; good for a Heroku-like workflow with container and GPU control, though it is infrastructure rather than an inference specialist.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You want containers, background jobs, databases and GPU workloads deployed through one platform with Git-based CI/CD.
  - You need a free sandbox with a fixed resource allowance to evaluate the workflow before paying.
  - You want bring-your-own-cloud deployment while keeping a managed platform SDK, RBAC, autoscaling and preview environments.
avoid_when:
  - You need a free plan with no payment method on file; Northflank requires a valid payment method to prevent abuse.
  - You need a dedicated LLM serving platform with GPU cold-start tuning and per-request inference APIs; Northflank is general compute and containers.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official northflank.com/pricing and docs confirm microVM sandboxes and own-cloud option. Independent: BleepingComputer (2026-10-31, https://www.bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) reports the October 2026 breach where customer secrets were decrypted and AI API keys abused. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Northflank is a platform-as-a-service for deploying containers, background jobs, databases and GPU workloads. It runs either on Northflank Cloud or in a customer's own cloud account through BYOC. The product bundles builds, pipelines, preview environments, logging, metrics, autoscaling and a platform SDK, with a free Sandbox tier that is unusual for a GPU-capable PaaS.

## Why It's in the Arsenal

A team serving an AI feature often needs more than a model endpoint: a web service, a worker queue, a database and occasionally a GPU job. Northflank offers those in one place with per-second billing and an own-cloud path. It is a practical alternative to stitching together a PaaS, a GPU cloud and a database vendor, though it is not an inference-specific runtime.

## Key Features

- Services and jobs deployed from Git, container registries or pipeline steps.
- Managed Northflank Cloud and BYOC clusters in AWS, GCP, Azure, Oracle, Nebius and other supported providers.
- GPU workloads on managed cloud or in your own cloud, with autoscaling, RBAC and resource limits.
- Preview environments, pipelines, build logs, metric dashboards and release history.
- Sandboxes for isolated code or agent execution.
- Platform SDK, API and Cloud Harnesses for programmatic and agent-driven operations.
- Databases and persistent volumes alongside stateless services.

## Architecture / How It Works

Northflank builds a container image from a Git repository or registry reference, then runs it as a service or job on a managed cluster or in a linked cloud account. Per-second billing meters container and node usage. Services receive stable endpoints and can autoscale; jobs run to completion; persistent volumes and databases retain state. In BYOC mode, the compute and network remain in the customer's cloud account while Northflank provides the control plane, deployment pipeline and dashboards. GPU workloads use the same deployment model but require GPU-capable nodes or a GPU-enabled plan.

## Getting Started

Create an account and add a payment method for the Sandbox. Create a project, link a Git account or container registry, and add a service. Choose a compute plan or GPU, region, build settings and scaling, then deploy. The platform shows build logs, runtime logs and metrics. Configuration can be managed through the dashboard, API, SDK or Git-backed pipelines, and BYOC begins by linking a cloud account and cluster. The docs contain language guides, GPU guides and migration paths.

## Use Cases

- Hosting an API wrapper around a model with preview environments per pull request.
- Running a background worker that processes inference queues alongside a managed database.
- Adding GPU batch jobs or a GPU-backed service without giving up platform observability.
- Running workloads in a company cloud account under BYOC while using Northflank for deployment UX.

## Strengths

- Combines services, jobs, databases, sandboxes and GPU workloads in one platform.
- Free Sandbox provides a real evaluation allowance, though it requires a payment method.
- BYOC and multi-cloud options let teams keep compute inside existing cloud commitments.
- Rich release tooling includes preview environments, pipelines, logs, metrics and RBAC.

## Limitations / When NOT to Use

- It is general-purpose infrastructure, not an inference-optimized server; LLM-specific features such as KV-cache-aware routing or token billing are not its focus.
- The Sandbox requires a payment method, and the free allowance is fixed at up to $20/month of resources.
- BYOC moves billing and some operational work back to your cloud account; node costs are separate from the platform fee.
- GPU types, regions and quotas vary by cluster and plan, so capacity planning needs current docs and testing.

## Integration Patterns

- Put a model-serving container on a GPU service and keep the public API on a CPU service with autoscaling and auth.
- Use jobs for batch inference or embedding workloads and a managed database for job state.
- Connect preview environments to pull requests so each model or prompt change gets an isolated endpoint.
- Automate deployments with the Platform SDK and store secrets in Northflank secret groups.
- In BYOC, pair Northflank services with cloud-native queues and object storage in the same account.

## Resources

- [Northflank product page](https://northflank.com/)
- [Northflank documentation](https://northflank.com/docs)
- [Northflank pricing](https://northflank.com/pricing)
- [Northflank GPU workloads guide](https://northflank.com/docs/v1/application/use-cases/run-gpu-workloads)

## Buzz & Reception

Northflank publishes a free Sandbox and customer case studies; BleepingComputer reported the October 2026 breach in which customer secrets were decrypted and AI API keys were abused. No hands-on test was run here.
