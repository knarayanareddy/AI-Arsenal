---
id: saladcloud
name: SaladCloud
type: tool
job:
  - production-serving
  - deployment
description: Distributed cloud of consumer RTX GPUs for container workloads, with per-second billing and an OpenAI-compatible inference API
url: https://salad.com/
cost_model: usage-based
pricing_detail: GPUs from $0.015 per GPU-hour at Lowest priority, billed per second. Higher priority tiers, reserved dedicated capacity and transcription usage are priced separately; there is no free trial.
tags:
  - inference
  - cloud
  - efficiency
  - self-hosted
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.salad.com/
github_url: null
alternatives:
  - runpod
  - modal
  - beam-cloud
  - cerebrium
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Low-cost RTX GPU capacity for interruptible container, transcription and batch workloads; consumer-grade nodes and priority interruption make it a poor fit for strict low-latency or SLA-bound serving.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You can run batch, rendering, transcription or image-generation work as Docker containers and tolerate node interruption at the lowest price tier.
  - You want per-second GPU billing with no minimum commitment and thousands of RTX-class GPUs available on demand.
  - You need Kubernetes-style scheduling through Virtual Kubelet without operating your own GPU nodes.
avoid_when:
  - You need guaranteed latency, uptime or single-region consistency for customer-facing real-time inference.
  - Your workload requires datacenter-class accelerators, strict compliance boundaries or software that cannot handle retries and checkpointing.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: salad.com/pricing and docs.salad.com confirm a consumer-GPU container network, per-second billing from $0.015/GPU-hour, priority tiers and no free trial. Independent: SemiAnalysis ClusterMAX (https://www.clustermax.ai/cloudreview/saladcloud) rates it Underperforming, citing consumer GPUs and missing high-end parts. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

SaladCloud is a distributed cloud built from idle consumer GPUs, mostly gaming PCs. Customers deploy Docker containers, and Salad schedules them across that network when devices are idle. The product family includes Salad Container Engine for custom workloads, Inference and an OpenAI-compatible AI Gateway for hosted models, a transcription API, and dedicated reserved capacity.

## Why It's in the Arsenal

Not every AI workload needs an H100 cluster with an uptime SLA. Batch transcription, rendering, synthetic data generation and asynchronous image pipelines are often cost-dominated and tolerant of retries. SaladCloud offers per-second RTX capacity at prices far below datacenter clouds. It is a useful reference for teams deciding whether a workload can be made interruptible enough to run on distributed consumer hardware.

## Key Features

- Salad Container Engine for deploying arbitrary Docker images across thousands of GPUs.
- Per-second billing with Lowest, normal and higher-reliability priority tiers.
- One-click recipes for popular open models, plus hosted Inference and Transcription APIs.
- AI Gateway exposes an OpenAI-compatible LLM endpoint served from the network.
- Virtual Kubelet integration for scheduling Kubernetes pods onto Salad nodes.
- Dedicated reserved capacity and private AI cloud offerings for steady workloads.

## Architecture / How It Works

Salad runs an agent on participating devices and assigns container replicas when those devices are idle. A customer submits a container group with an image, GPU class, replica count and priority tier; the scheduler places replicas on eligible nodes and pulls the image. Because nodes join and leave the pool, workloads should treat replicas as disposable and keep state in an external queue, database or object store. Higher priority tiers trade cost for more reliable placement. The hosted Inference and AI Gateway products reuse this pool behind a managed API.

## Getting Started

Build a Docker image that listens on an HTTP port, push it to a container registry, and create a container group in the Salad portal or through its API. Choose the GPU classes, replica count and priority tier, then expose the required port. The documentation includes a migration guide from other GPU clouds, a CLI/API reference, and model recipes that can be launched without building an image. Start with a small low-priority replica to measure cold-start and interruption behavior before increasing scale.

## Use Cases

- Batch transcription or audio processing using the managed Transcription API or a custom Whisper container.
- Asynchronous image generation and rendering where jobs can be retried if a node disappears.
- Running open-source LLM inference with the hosted Inference or AI Gateway endpoints at low cost.
- Extending a Kubernetes cluster with Virtual Kubelet for burst GPU work.

## Strengths

- Among the lowest per-GPU-hour prices for RTX-class compute, billed by the second.
- Simple container deployment without Kubernetes or a dedicated MLOps stack.
- Multiple products cover raw containers, managed transcription and an OpenAI-compatible LLM endpoint.
- Virtual Kubelet lets Kubernetes users burst onto the network using familiar scheduling objects.

## Limitations / When NOT to Use

- Nodes are consumer hardware, and lower priority tiers are explicitly interruptible; latency and availability vary more than on datacenter clouds.
- There is no free trial, and dedicated or high-priority capacity costs more than the headline $0.015 per GPU-hour.
- Production serving needs external state, retries, checkpointing and health checks; local disk state on a replica is not durable.
- Compliance, data-residency and hardware-assurance requirements should be checked against the workload before choosing a distributed consumer network.

## Integration Patterns

- Put jobs on a durable queue, run stateless workers on Salad, and acknowledge jobs only after outputs are written to object storage.
- Use the hosted Transcription API for standard speech workloads and custom containers for proprietary models.
- On Kubernetes, create Virtual Kubelet node pools for burst workloads and keep latency-critical pods on dedicated nodes.
- Configure replicas across GPU classes and priority tiers, then monitor interruption and queue-delay metrics.
- Place an authentication gateway in front of any public container port and keep provider keys in environment secrets.

## Resources

- [SaladCloud product page](https://salad.com/)
- [SaladCloud documentation](https://docs.salad.com/)
- [SaladCloud pricing](https://salad.com/pricing)
- [SaladCloud AI Gateway](https://salad.com/ai-gateway)

## Buzz & Reception

SemiAnalysis ClusterMAX rates SaladCloud Underperforming, citing consumer-grade GPUs and no high-end SXM parts in Secure Cloud; it notes SOC 2 Type 1 certification and no cold-boot charges.
