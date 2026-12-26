---
id: qovery
name: Qovery
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Agentic DevOps platform that deploys applications and AI agents onto Kubernetes in your own cloud or on-premises
url: https://www.qovery.com/
cost_model: freemium
pricing_detail: Free plan runs on a cluster you already have at $0 forever. Starter is $299/month and Growth is $899/month billed yearly, each with a 14-day free trial; Scale is custom.
tags:
  - cloud
  - kubernetes
  - orchestration
  - self-hosted
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Free plan is $0 forever for developers and their agents on a Kubernetes cluster you already run. Paid plans start at $299/month billed yearly with a 14-day free trial.
self_hostable: false
open_source: false
source_url: null
docs_url: https://www.qovery.com/docs
github_url: null
alternatives:
  - railway
  - porter
  - northflank
  - vercel
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Agentic DevOps layer for Kubernetes in your own cloud with guardrails for AI-agent deploys; best for teams on Kubernetes, since the free plan needs a cluster and paid plans start at $299/month.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You run Kubernetes in your own cloud or on-premises and want developer self-service, preview environments and zero-downtime rollouts.
  - You want AI coding agents to deploy within platform guardrails, audit trails and cost controls instead of raw cluster credentials.
  - You want to start on an existing cluster with the free plan before committing to a paid team plan.
avoid_when:
  - You do not already have a Kubernetes cluster and want a simple serverless GPU platform; the free plan requires your own cluster.
  - You need a model-serving runtime with token billing; Qovery deploys and operates applications, not inference endpoints.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: qovery.com/pricing and docs confirm Free on your own Kubernetes cluster, Starter $299/mo, Growth $899/mo, guardrails and agent workflows. Independent: Railyard analysis (https://railyard.run/blog/qovery-multicloud-devops) confirms the Free own-cluster tier, paid tiers, BYOC clouds and agent MCP/skill. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Qovery is an agentic DevOps platform for deploying applications and AI agents on Kubernetes. The control plane sits in front of a Kubernetes cluster in the customer's cloud account or on-premises and gives developers a self-service interface. It combines GitOps, preview environments, zero-downtime rollouts, deployment guardrails, audit trails and cost controls, and exposes deploying with an AI agent, CLI, API or Terraform.

## Why It's in the Arsenal

Kubernetes is powerful but hard to expose safely to every developer, and AI coding agents make that harder: an agent that can apply arbitrary manifests is a security risk. Qovery's model is to let agents deploy through a platform with boundaries. That makes it relevant to platform teams standardizing how applications and AI agents are shipped, not just how models are served.

## Key Features

- Deploy applications and AI agents from Git repositories, container images or templates.
- GitOps workflows, preview environments and zero-downtime rolling deployments.
- Guardrails, audit trail and cost control for deployments triggered by developers or agents.
- CLI, API, Terraform provider and an AI-agent deployment path.
- Bring-your-own Kubernetes: connect an existing EKS, GKE, AKS or on-prem cluster.
- Managed cluster option on paid plans and a local laptop demo for evaluation.
- Multi-environment management with project and environment boundaries.

## Architecture / How It Works

Qovery connects to a Kubernetes cluster through a cluster agent and a cloud account with scoped permissions. A control plane manages application definitions, build pipelines, secrets and environment settings. Deployments are reconciled against Kubernetes resources in the connected cluster; preview environments create isolated namespaces or environments; rollouts use Kubernetes deployment primitives to avoid downtime. AI agents interact with Qovery's API or CLI, so policies and audit logs apply at the platform layer rather than at raw cluster access.

## Getting Started

Sign up without a credit card. For the free plan, connect an existing Kubernetes cluster and cloud account; for paid plans, you can also use a managed cluster depending on plan. Create a project and environment, connect a Git repository or container image, set the service and resource configuration, and deploy. The AI agent, CLI, API and Terraform paths all configure the same platform objects. The docs include a laptop demo path for trying Qovery before connecting a cluster.

## Use Cases

- A platform team provides internal developer self-service on an existing Kubernetes estate.
- An engineering team lets coding agents open preview environments and deploy changes under audit controls.
- A company wants zero-downtime rollouts and rollback for an inference API wrapper without teaching every developer Kubernetes.
- A team migrates workloads from Heroku or Render to Kubernetes in its own cloud.

## Strengths

- Strong fit for organizations that already own Kubernetes and cloud accounts.
- Explicit guardrails, audit trail and cost controls for agent-triggered deployments.
- Multiple interfaces cover developers, platform teams and coding agents: UI, CLI, API, Terraform and AI agent.
- Free plan on an existing cluster and a laptop demo lower the evaluation barrier.

## Limitations / When NOT to Use

- Requires an existing Kubernetes cluster for the free plan; that is significant setup for teams without one.
- Paid plans start at $299/month billed yearly, with Growth at $899/month; pricing is not aimed at hobby projects.
- It is a deployment platform, not a model server; model runtimes, GPUs and inference autoscaling still need a separate serving layer.
- Running Kubernetes yourself still means cluster upgrades, networking and observability toil underneath Qovery.

## Integration Patterns

- Put Qovery in charge of the application namespace while a separate model-serving stack or endpoint supplies inference.
- Give coding agents a scoped Qovery token or MCP/CLI workflow instead of cluster-admin kubeconfig.
- Use preview environments per pull request and audit logs to track agent-created environments.
- Connect existing cloud resources such as managed databases, object storage and secret managers from application config.
- Export platform logs and metrics to the existing observability stack and set cost budgets per environment.

## Resources

- [Qovery product page](https://www.qovery.com/)
- [Qovery documentation](https://www.qovery.com/docs)
- [Qovery pricing](https://www.qovery.com/pricing)
- [Deploy with a Qovery AI agent](https://www.qovery.com/docs/getting-started/quickstart/ai-agent)

## Buzz & Reception

Railyard's analysis covers Qovery's Free own-cluster tier, paid tiers, BYOC clouds and agent-facing MCP/skill ([Railyard](https://railyard.run/blog/qovery-multicloud-devops)). No independent performance benchmark was verified.
