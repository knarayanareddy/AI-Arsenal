---
id: camunda
name: Camunda
type: tool
job:
  - orchestration
  - deployment
description: "Process orchestration platform that coordinates AI agents, people and systems across end-to-end business workflows"
url: "https://camunda.com/"
cost_model: freemium
pricing_detail: "Self-Managed Development is free for local build and test; production self-managed requires an Enterprise licence; Camunda SaaS is sales-led with a 30-day free trial."
tags:
  - agents
  - orchestration
  - cloud
  - self-hosted
  - stateful
maturity: production
stack:
  - java
free_tier: true
free_tier_limits: "Self-Managed Development is free for local development with no licence; production use requires an Enterprise licence or a paid SaaS plan."
self_hostable: true
open_source: false
source_url: "https://camunda.com/pricing/"
docs_url: "https://docs.camunda.io/"
github_url: null
alternatives:
  - temporal
  - n8n
  - windmill
integrates_with:
  - langchain-tool
  - openai-agents-python
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "BPMN process control, human tasks and an open architecture suit regulated end-to-end workflows; production licensing is enterprise-only and heavier than developer orchestrators."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "A long-running business process must combine AI agents, human approvals and existing services under explicit process ownership"
  - "You need BPMN and DMN models with an operations console, audit trail and self-managed or SaaS deployment options"
avoid_when:
  - "You only need a lightweight agent loop or short-lived workflow and do not need process modelling or enterprise governance"
  - "You need a free production licence or an open-source codebase rather than a commercial enterprise platform"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: camunda.com, pricing and docs.camunda.io (Self-Managed Development free, production Enterprise licence; SaaS sales-led with 30-day trial). Independent TechTarget review (2026-06-02; https://www.techtarget.com/news/6-best-open-source-workflow-engines-for-2026/857102/) covers agentic orchestration, Zeebe and Camunda Copilot. No hands-on run."
buzz_sources: []
---

## Overview

Camunda is a process orchestration platform built around BPMN process models and the Zeebe workflow engine. It is extending that foundation into agentic orchestration: AI agents become participants in a larger process alongside human tasks, deterministic service calls and business rules. The platform offers self-managed and SaaS deployment, with tools for modelling, operating and auditing processes.

## Why It's in the Arsenal

The catalogue's workflow engines mostly target developers who want durable execution or task scheduling. Camunda comes from the business-process world, where the process itself is the controlled artifact and people are first-class participants. That is a useful comparison for teams that must put an agent inside a regulated loan, claim or employee-onboarding process with explicit approvals, timeouts and audit history. It also shows the enterprise pricing model: a free development edition, a 30-day SaaS trial and sales-led production licensing.

## Key Features

- BPMN process models executed by the Camunda engine, with DMN decisions for business rules.
- Human tasks, approvals and escalation paths inside the same process as automated steps.
- Agentic orchestration features that connect AI agents and tools to modelled processes.
- Operate, Tasklist, Identity and Optimize components for running, human work, access and analytics.
- Self-managed deployment for local development or production, plus a hosted SaaS option.

## Architecture / How It Works

A process definition is deployed to the engine, which creates process instances that advance through events, service tasks, user tasks and gateways. Service tasks call workers, HTTP endpoints or connectors; user tasks appear in Tasklist for a person to complete; timers and message events handle waits and external signals. AI agents can be attached as service tasks or connectors, so their output is treated as process data that can be validated, routed or held for approval. Operate records instance state and history, while Identity controls access. Self-managed installations place the engine and supporting components in the operator's infrastructure.

## Getting Started

Model one bounded process first, such as an approval that needs document extraction and a manager decision. Run it locally with the Self-Managed Development edition, which requires no licence, then test failure paths and human task handoffs. For production, choose self-managed Enterprise or SaaS and confirm licensing, identity integration and support terms before migrating real business data.

## Use Cases

1. A lender models loan intake with document extraction, risk checks, agent analysis and underwriter approval.
2. An insurer routes claims through automated validation, an agent review step and human escalation above a threshold.
3. An HR team orchestrates onboarding across ticket creation, equipment requests and manager tasks.
4. A utility coordinates field-service exceptions where an agent diagnoses reports and a scheduler dispatches crews.

## Strengths

- Explicit process models make ownership and handoffs visible across agents, people and services.
- Human tasks and timers are native, not add-ons to an agent loop.
- Self-managed development is free, so teams can validate models before buying production licences.
- Mature operations tooling provides instance history and audit information.

## Limitations / When NOT to Use

- Production self-managed use requires an Enterprise licence, and SaaS pricing is sales-led.
- BPMN modelling and platform operations add overhead for simple short-lived agent workflows.
- The product is proprietary; teams wanting a permissive open-source runtime should look at other engines.
- Integrating agent frameworks may require custom workers or connectors rather than importing code directly.

## Integration Patterns

Expose an agent as a service task behind a worker or connector, validate its structured output with process gateways and keep write actions behind explicit steps. Use user tasks for approvals and message events for asynchronous callbacks. Connect identity and audit data to enterprise systems, and keep prompts and tool definitions in a separate repository so process versions and agent versions can be traced together.

## Resources

- [Camunda](https://camunda.com/)
- [Documentation](https://docs.camunda.io/)
- [Pricing](https://camunda.com/pricing/)
- [What is agentic orchestration](https://camunda.com/)

## Buzz & Reception

TechTarget's workflow-engine review (2026-06-02) covers Camunda's agentic orchestration, Zeebe and Camunda Copilot ([TechTarget](https://www.techtarget.com/news/6-best-open-source-workflow-engines-for-2026/857102/)). Pricing and product facts come from Camunda's website and documentation read on 2026-12-26; the platform was not installed or benchmarked.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
