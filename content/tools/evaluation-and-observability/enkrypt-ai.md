---
id: "enkrypt-ai"
name: "Enkrypt AI"
type: "tool"
job: ["security-and-guardrails","evaluation","monitoring"]
description: "AI security platform with agent guardrails, red teaming, MCP scanning and policy enforcement"
url: "https://www.enkryptai.com"
cost_model: "freemium"
pricing_detail: "Explore $0 (500 start credits, 50/mo); Launch $149/mo; Scale $1,499/mo; Enterprise custom; annual billing saves about 10%."
tags: ["security","guardrails","mcp"]
maturity: "production"
stack: ["polyglot"]
free_tier: true
free_tier_limits: "Explore plan is $0/month with 500 credits to start and 50 credits per month; paid plans add monthly credits and features."
self_hostable: true
open_source: false
source_url: null
docs_url: "https://docs.enkryptai.com"
github_url: null
alternatives: ["llm-guard","garak","pyrit","rebuff"]
integrates_with: ["litellm","portkey","langsmith"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Broad security suite with a free tier for basic testing; credit limits and enterprise-gated MCP governance make it best for funded teams with clear scope."
status: "active"
phase: "evaluation-and-observability"
audience: ["production","prototype"]
best_when: ["You want guardrails, red teaming, PII masking and MCP server scanning from one vendor, with a free tier to test basic defenses.","Your compliance program needs OWASP, NIST or EU AI Act reporting and enterprise VPC or on-prem options."]
avoid_when: ["You only need a lightweight prompt filter and want no usage credits, because Enkrypt bundles many modules into a credit-metered suite.","You need full MCP gateway and multi-modal red-team features on a free plan, since those are listed on the Scale or Enterprise tiers."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against enkryptai.com/pricing and independent SiliconANGLE reporting on Anaconda's Enkrypt acquisition (https://siliconangle.com/2026/10/06/anaconda-expands-beyond-python-with-agent-swarms-and-ai-security-testing, 2026-10-06). Explore $0, Launch $149/mo, Scale $1,499/mo; guardrails, red teaming, policy engine, MCP scanner. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Enkrypt AI is an AI security platform covering runtime guardrails, red teaming, policy enforcement, data-risk auditing and MCP security. Modules include Agent Guardrails, Agent Red Teaming, an Agent Policy Engine, MCP Gateway, MCP Scanner and ClawPatrol for agent action governance. The company announced it is joining Anaconda.

## Why It's in the Arsenal

Teams building agents need both pre-deployment testing and runtime enforcement, and MCP servers add another attack surface. Enkrypt bundles those controls in one platform with a self-serve tier, which makes it easier to start than assembling separate scanning and guardrail tools.

## Key Features

- Runtime agent guardrails and PII detection/masking.
- Automated red teaming, including multi-modal red teaming on higher tiers.
- Agent Policy Engine and ClawPatrol action governance.
- MCP Scanner and MCP Gateway for tool ecosystem security.
- Compliance mappings to OWASP, NIST and EU AI Act, audit logs and enterprise SSO.

## Architecture / How It Works

Applications call Enkrypt APIs or SDKs before and after model or tool calls; policies and classifiers return allow, block or redact decisions. Red-team jobs generate adversarial inputs and score model or agent responses. Data-risk audits inspect datasets, fine-tunes and embeddings, while MCP scanning evaluates server configurations and tool exposures. The platform aggregates results in risk dashboards with audit exports.

## Getting Started

Create a free Explore account to obtain starting credits, then connect a test app or send sample prompts to the guardrail API. Run a basic red-team suite and inspect findings. For MCP workloads, scan server manifests or route through the MCP gateway on the appropriate paid tier. Review credit consumption and upgrade paths before production use.

## Use Cases

- Adding runtime prompt-injection and PII guards to a customer-facing assistant.
- Red-teaming an internal agent before launch and tracking findings to closure.
- Scanning third-party MCP servers for risky tools before adding them to an agent.

## Strengths

- Covers runtime guardrails, red teaming, data risk and MCP security in one suite.
- Free Explore tier with starting credits supports initial testing.
- Compliance mappings and audit logs address enterprise review needs.
- Enterprise VPC/on-prem and SSO options provide a path for regulated deployments.

## Limitations / When NOT to Use

Usage is credit-metered, and higher-value modules such as multi-modal red teaming and the MCP Gateway appear only on the $1,499/month Scale or Enterprise tiers. The platform is proprietary, and the announced Anaconda acquisition may affect roadmap and packaging. Self-hosted and VPC deployment are enterprise options. Credits make cost forecasting less direct than per-seat plans, and guardrail efficacy still depends on policy tuning and ongoing red-team evaluation. It is not a general LLM tracing platform, though it can complement one.

## Integration Patterns

- Insert guardrail checks at model input/output and before tool execution in the agent runtime.
- Add MCP server scans to the approval process for new tools or connectors.
- Run red-team suites in CI before major prompt or model changes and archive compliance reports.
- Export audit events to the SIEM alongside gateway and application logs.

## Resources

- [Enkrypt AI](https://www.enkryptai.com)
- [Enkrypt AI pricing](https://www.enkryptai.com/pricing)
- [Enkrypt AI documentation](https://docs.enkryptai.com)

## Buzz & Reception


SiliconANGLE reported on 2026-10-06 that Anaconda acquired Enkrypt and is folding its agent red-teaming, guardrails and MCP security testing into its platform. Enkrypt's pricing and site remain the official source; no hands-on test was run for this entry.

