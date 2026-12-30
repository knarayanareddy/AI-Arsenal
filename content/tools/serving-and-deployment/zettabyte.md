---
id: zettabyte
name: Zettabyte zSUITE
type: tool
job:
  - fine-tuning
  - deployment
description: "Self-service NVIDIA H100 GPU cloud for training, fine-tuning and serving LLMs, billed by the GPU-hour with on-demand and reserved capacity"
url: https://zettabyte.com/zcloud/on-demand
cost_model: usage-based
pricing_detail: "H100 US$3.20 per GPU-hour on demand, partial hours prorated, data transfer included; reserved clusters from US$2.80/GPU-hour with 8-GPU and one-month minimums."
tags: [fine-tuning, inference, training, cloud]
maturity: production
stack: [polyglot]
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://zettabyte.com/zcloud/on-demand
github_url: null
alternatives: [runpod, together-ai, prime-intellect]
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Self-service H100 rentals with a published hourly rate and no minimum commitment; H200 and B300 require reservations and Slurm or bare metal are not offered."
status: active
phase: serving-and-deployment
audience: [prototype, production]
best_when:
  - "You need short NVIDIA H100 runs for fine-tuning, notebooks or inference spikes without signing a direct contract or reserving a cluster."
  - "You want a published hourly rate with prepaid credit, prorated partial hours and included data transfer."
avoid_when:
  - "You need H200 or B300 GPUs on demand; those require reserved capacity with at least an 8-GPU, one-month commitment."
  - "Your workflow depends on Slurm, virtual machines, bare metal or a managed fine-tuning interface, which this service does not offer."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: Zettabyte press release dated 2026-12-28 and on-demand product page. Self-service signup via console; H100 SXM5 80GB, 8 per node, 400Gb NDR InfiniBand; US$3.20/GPU-hour on demand, US$2.80 reserved; no Slurm, VMs or bare metal. No independent benchmarks; no hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** Zettabyte zSUITE opened self-service access on 2026-12-28, letting developers rent NVIDIA H100 GPUs by the hour with prepaid credit and no contract. It is a straightforward GPU cloud for short training, fine-tuning and inference jobs, not a managed ML platform.

## Overview

Zettabyte opened self-service access to the GPU-as-a-Service platform in its zSUITE portfolio on 2026-12-28. Before this launch, the service was available to organizations through direct contracts. The new self-service path lets individual developers and companies register on the console, add prepaid credit, and rent GPU capacity by the hour, from a single GPU up to full nodes.

The platform supplies on-demand NVIDIA H100 GPUs for training, fine-tuning and serving models, plus dedicated inference endpoints for finished models. Reserved capacity is available on H100, H200 and B300 GPUs for terms of one month or longer. Zettabyte designs and operates both the GPU clusters and the orchestration software.

## Why It's in the Arsenal

Zettabyte fills a specific gap in the serving and deployment stack: raw GPU capacity with a public hourly price and no enterprise contract. That is different from managed fine-tuning services such as Together AI, Tinker or Prime Intellect, which bundle training APIs and serving, and from reserved cluster providers that require long commitments. For an individual developer or a small team, a single H100 for a few hours is often the difference between testing a fine-tuning recipe and not running it.

The service also illustrates the current shape of GPU-cloud competition. It offers NVIDIA H100 SXM5 80GB nodes with eight GPUs, 400Gb NDR InfiniBand, up to 96 CPU cores, 2 TB of RAM and 7.68 TB of NVMe per node. The on-demand rate is US$3.20 per GPU-hour and reserved capacity starts at US$2.80, but Zettabyte says on-demand rates vary with capacity availability and the console shows the current rate before purchase. Verify the live price before budgeting.

## Key Features

- On-demand NVIDIA H100 SXM5 80GB GPUs from one GPU to a full node.
- US$3.20 per GPU-hour on demand, with partial hours prorated and no minimum usage period.
- Data transfer included at no extra charge.
- Reserved clusters on H100, H200 and B300 from US$2.80 per GPU-hour, with terms of one month or longer and a minimum of eight GPUs.
- Web console for notebooks and AI workloads, plus a command-line tool that AI coding agents can operate.
- Prepaid credit, email and phone verification, and account review for larger allocations.
- ISO/IEC 27001:2022 claim on the product page and 24/7 support.

## Architecture / How It Works

Customers start at console.zettabyte.com, register an account, verify an email address and phone number, add a payment card and prepaid credit, then choose a GPU type and launch a notebook or workload. Workloads can also be launched from a terminal with Zettabyte's command-line tool, which the company says starts jobs in as little as 15 seconds; that figure excludes signup, identity checks and payment setup. Each H100 node exposes eight SXM5 GPUs with 80 GB of memory each, connected through 400Gb NDR InfiniBand, with up to 96 CPU cores, 2,048 GB of RAM and 7,680 GB of NVMe storage.

Zettabyte does not offer Slurm, virtual machines or bare metal on this product; customers run notebooks and AI workloads through the console or CLI. On-demand H100 capacity is billed by the GPU-hour with partial hours prorated, while H200 and B300 capacity appears only through reserved clusters with a one-month minimum. Larger GPU allocations require a formal review, and access is subject to account verification and the acceptable-use policy; the advertised availability figure is a company claim from its own 12-month reference period.

## Getting Started

Create an account at the Zettabyte console, verify your email and phone number, and add a payment card and prepaid credit. Choose an H100 GPU allocation, then start a notebook or submit a workload from the console or the command-line tool. The product page warns that on-demand rates vary with capacity, so check the console price before each purchase.

The on-demand page links a GPU memory calculator for estimating whether a model fits in H100 memory, and the reserved-cluster page covers H200 and B300 options. For a first job, start with a single GPU and a short notebook to confirm the image, storage and network setup; move to a full node only when the workload needs multi-GPU communication.

## Use Cases

1. **Short fine-tuning runs**: rent one H100 by the hour for a LoRA or full fine-tuning experiment without committing to a cluster contract.
2. **Inference spikes**: serve a model on dedicated endpoints or run batch inference when your own capacity is saturated.
3. **Prototyping and benchmarking**: test kernels, quantization settings or model serving configurations on H100 hardware for a few hours.

## Strengths

- Published on-demand price and prepaid billing make short jobs easy to estimate.
- No minimum commitment on on-demand H100s; partial hours are prorated and data transfer is included.
- Eight-GPU H100 nodes with InfiniBand and substantial CPU, RAM and NVMe per node suit multi-GPU work.
- Console and CLI access support both manual notebooks and automated workloads.

## Limitations / When NOT to Use

- On-demand capacity is limited to NVIDIA H100 SXM5 GPUs. Larger-memory H200 and B300 parts sit behind a reserved-cluster process with at least eight GPUs and a one-month term, so the self-service path cannot serve every workload.
- The execution surface is notebooks and workloads through a web console or CLI; teams with schedulers, VM images or custom bare-metal provisioning must adapt. The documentation does not list Slurm, VM or bare-metal options.
- Zettabyte operates the clusters itself, so capacity, maintenance windows and network policy are outside the customer's control. The 99.998% availability and below-market-price statements are company claims, and competing H100 indices in December 2026 included lower reference prices, so check the console quote and compare.
- The product page does not publish independent throughput, interconnect or long-run stability results. This entry did not run a multi-node job, so the 15-second launch and InfiniBand claims remain untested here.
- Because prepaid credit is required and larger allocations need review, teams should confirm refund, quota and account-verification behavior before loading a large balance.

## Integration Patterns

- Use Zettabyte for short on-demand jobs and move long, steady workloads to reserved clusters or another provider when the commitment is justified by utilization.
- Keep model weights, datasets and training code in your own storage or a cloud bucket so you can switch GPU providers without re-uploading everything manually.
- For end-to-end fine-tuning, pair raw H100 capacity with a training framework such as Axolotl, Unsloth or TRL; for serving, compare the dedicated endpoint with vLLM or SGLang you operate yourself.
- Automate job launch through the CLI only after confirming that the console rate and capacity match your budget, because on-demand prices can vary with availability.

## Resources

- [On-demand GPU product page](https://zettabyte.com/zcloud/on-demand)
- [Zettabyte console](https://console.zettabyte.com/)
- [Reserved clusters](https://zettabyte.com/zcloud/reserved-clusters)
- [GPU memory calculator](https://zettabyte.com/tools/gpu-memory-calculator)
- [Zettabyte press release](https://zettabyte.com/press/gpu-as-a-service-llm-training-inference)

## Buzz & Reception

Zettabyte announced the self-service launch on 2026-12-28, and the announcement clarifies that the platform was previously sold only through direct contracts. Trade coverage on the same day focused on the end of the contract requirement, the H100 hourly rate, the prepaid-credit signup and the lack of published rates for H200 and B300 on-demand. Some coverage queried the price claim against independent H100 indices. No independent performance review or training benchmark was found on 2026-12-28.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
