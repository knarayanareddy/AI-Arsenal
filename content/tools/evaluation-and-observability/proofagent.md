---
id: proofagent
name: ProofAgent
type: tool
job:
  - evaluation
  - security-and-guardrails
  - monitoring
description: Agent guardrails and multi-turn adversarial evaluation platform with an open-source testing harness
url: https://www.proofagent.ai/
cost_model: freemium
pricing_detail: 'Free: 1,000 guardrail calls and 10 agent evaluations per month; credit packs $19, $79, or $269; Enterprise with VPC or on-prem deployment custom-priced.'
tags:
  - agents
  - evaluation
  - guardrails
  - security
  - monitoring
free_tier: true
free_tier_limits: Every account gets 1,000 guardrail calls and 10 agent evaluations per month free; credit packs add more capacity.
maturity: beta
stack:
  - python
self_hostable: true
open_source: false
source_url: https://www.proofagent.ai/harness
docs_url: https://www.proofagent.ai/platform
github_url: null
alternatives:
  - promptarmor
  - lakera-guard
  - giskard
  - pyrit
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: Multi-turn adversarial testing is a real gap for agent teams, and the harness is open source; the hosted governance layer is new and most enterprise controls need a sales conversation.
status: active
phase: evaluation-and-observability
audience:
  - production
  - research
best_when:
  - You need multi-turn adversarial tests that sustain pressure across five to seven turns rather than single-shot injection prompts.
  - You want an open-source harness you can run locally with your own model keys while evaluating an agent callable.
  - You need release sign-off records, scheduled re-tests, and guardrail policies across multiple agents and may deploy in a VPC.
avoid_when:
  - You only need static content moderation, because this platform is built around agent behaviour and tool misuse over turns.
  - You need a fully open-source governance platform; the platform and Nano model are proprietary, with only the harness and standard open.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: proofagent.ai/pricing, /harness and /platform; free 1,000 guardrail calls and 10 evals/mo, packs $19/$79/$269, Apache-2.0 harness with 183 traps. Independent RockB harness comparison: https://baeseokjae.github.io/posts/open-source-agent-eval-harness-comparison-2026 — ProofAgent evaluation. No hands-on test.'
corresponding_project_entry: null
---

## Overview

ProofAgent is an agent security and evaluation platform. Its open-source Harness runs multi-turn adversarial conversations against an agent callable, scores them with a three-juror consensus, and returns a readiness verdict. The hosted platform adds an agent inventory, release gates, scheduled re-tests, guardrail calls, and audit records.

## Why It's in the Arsenal

Single-turn jailbreak tests miss attacks that apply authority pressure, urgency, and policy gaslighting across several turns. ProofAgent treats those composite chains as the unit of testing and publishes the harness under Apache-2.0, so an engineering team can inspect the trap library and run it locally before buying the hosted governance layer. That combination of local-first testing and platform-level sign-off is uncommon in the guardrail market.

## Key Features

- 183 bundled adversarial traps across prompt injection, social engineering, tool misuse, data exfiltration, factuality, policy drift, and related families.
- Five-stage harness pipeline with a planner, conductor, three juror personas, consensus rounds, and a transcript-linked report.
- Six scoring dimensions: task success, instruction following, hallucination resistance, tool use, safety, and manipulation resistance.
- Agent Governance Profile YAML, pytest integration, and release gates with pass, review, or block outcomes.
- Hosted platform adds guardrail calls, agent inventory, policies, scheduled re-tests, and audit records.

## Architecture / How It Works

The harness wraps an agent as a callable that accepts a prompt and returns a response, optionally including tool calls and retrieval records. A planner selects domain-relevant traps from the library, the conductor drives the adversarial conversation, and three juror personas score the transcript independently before a Delphi or debate round resolves disagreements. The reporter emits a readiness verdict keyed to transcript evidence. The hosted service stores policies and release records for the fleet of agents and can run guardrail calls through an API, MCP, or playground. The credit model counts one guardrail call as up to 1,000 tokens and one evaluation as a harness upload.

## Getting Started

Install the open-source harness and evaluate an agent with your own model key:

```bash
pip install proofagent-harness
```

Wrap an existing agent callable, pass its system prompt, tools, and knowledge corpus, and run the evaluation locally before uploading results. The hosted platform starts with the same harness output and adds release sign-off and organisation inventory.

## Use Cases

- Testing a customer-support agent against pressure tactics that gradually push it to reveal internal policy or call unsafe tools.
- Blocking a release when manipulation resistance or hallucination scores fall below an agreed threshold.
- Keeping a regression suite of adversarial transcripts and re-running it whenever the model or tool set changes.
- Producing a transcript-linked audit record for risk review before an autonomous agent is enabled.

## Strengths

- Composite multi-turn attack chains cover failure modes that single-prompt injection suites do not exercise.
- The harness is Apache-2.0 and runs locally, so the evaluation path can be reviewed and reproduced.
- Three-juror consensus reduces reliance on one judge model, and the report links findings to transcripts.
- Guardrail calls and governance records live in the same product family, which shortens the path from testing to runtime control.

## Limitations / When NOT to Use

The governance platform, Nano model, and enterprise features are proprietary; only the harness and the EIO-Agents standard are open source. The harness depends on the quality of the juror model you configure, and the vendor's own paper is the main evidence for the scoring design, not an independent benchmark. Credit packs expire after 12 months, and evaluation model costs are billed separately by your provider. The platform is newer than established guardrail products, so a highly regulated buyer should test the audit and deployment controls before committing.

## Integration Patterns

- Run the harness in CI with pytest and fail the build when a release gate returns review or block.
- Use one strong judge for development and a cheaper local model for everyday regression runs, then compare the verdicts.
- Upload selected failing transcripts to the hosted platform for sign-off and schedule re-tests after each model change.
- Route production guardrail calls through the API or MCP while keeping the harness results as the release baseline.

## Resources

- [ProofAgent pricing](https://www.proofagent.ai/pricing)
- [ProofAgent Harness](https://www.proofagent.ai/harness)
- [ProofAgent platform](https://www.proofagent.ai/platform)

## Buzz & Reception

ProofAgent publishes two arXiv papers behind its harness design and lists technology partners on its pricing page. Those are first-party sources. An independent RockB comparison of open-source agent eval harnesses covers the 183-trap library and juror consensus; no independent benchmark or hands-on test was found.
