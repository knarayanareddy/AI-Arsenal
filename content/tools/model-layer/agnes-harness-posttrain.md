---
id: agnes-harness-posttrain
name: Agnes Harness Post-Training Workbench
type: tool
job:
  - fine-tuning
  - evaluation
description: "Open-source Agnes Harness plugin for approved SFT, CPT, DPO, GRPO and SWE-RL training, evaluation, and hosted or local deployment"
url: https://github.com/AgnesAI-Labs/agh-app-posttrain
cost_model: open-source
pricing_detail: "Apache-2.0 plugin for Agnes Harness. Source and self-hosting are free; Agnes hosted cloud training is a separate paid service with no public rate card."
tags: [fine-tuning, agents, evaluation, training, mcp, self-hosted]
maturity: alpha
stack: [typescript]
free_tier: true
free_tier_limits: "Plugin source is free under Apache-2.0; hosted training compute requires an Agnes account or separate cloud resources."
self_hostable: true
open_source: true
source_url: https://github.com/AgnesAI-Labs/agh-app-posttrain
docs_url: https://github.com/AgnesAI-Labs/agh-app-posttrain
github_url: https://github.com/AgnesAI-Labs/agh-app-posttrain
alternatives: [openpipe-art, unsloth, axolotl]
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Open-source workbench that brings approval-gated training, evaluation and deployment into Agnes Harness; it is very new and tied to one harness."
status: active
phase: model-layer
audience: [production, research]
best_when:
  - "Your team already runs Agnes Harness and wants an open-source workbench that keeps training, evaluation and deployment behind explicit approvals."
  - "You want to run SFT, CPT, DPO, GRPO or SWE-RL on open models and either download the weights or use hosted compute."
avoid_when:
  - "You do not use Agnes Harness and want a standalone trainer that does not depend on a particular plugin runtime."
  - "You need published hosted GPU rates, an SLA, or independent benchmark evidence before committing to a training workflow."
version_tracked: "0.24.1"
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: agh-app-posttrain repo (Apache-2.0, created 2026-12-08, v0.24.1 on 2026-12-25), Agnes Harness repo (5,442 stars), and launch coverage dated 2026-12-25. Supports SFT/CPT/DPO/GRPO/SWE-RL, approvals, evaluation and weight export; hosted compute prices are not published. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** This plugin turns Agnes Harness into one workspace for data preparation, training runs, evaluations and weight export. Approval prompts cover compute-spending actions, and the whole workflow lives inside that harness.

## Overview

Agnes AI opened its internal post-training workflow to outside teams on 2026-12-25 through the Agnes Harness plugin market. The workbench plugin is published as `AgnesAI-Labs/agh-app-posttrain` under Apache-2.0, alongside the open-source Agnes Harness. It covers data preparation, training, evaluation and deployment for open models, and supports supervised fine-tuning, continued pretraining, DPO, GRPO and SWE-RL.

The plugin is intended for forward-deployed engineering teams that want to adapt open models to a customer's data without building the approval, tracking and evaluation plumbing themselves. Teams can use on-demand Agnes cloud compute or supply their own compute, and can either serve the result on Agnes or download trained weights for local deployment.

## Why It's in the Arsenal

This is the harness-native counterpart to standalone trainers such as Unsloth, Axolotl and OpenPipe ART. Its distinguishing design is that post-training lives inside the agent harness: the plugin exposes 13 skills and a set of MCP tools, and actions that spend compute, change model state or retire a deployment go through native approvals. That makes it interesting for teams that already coordinate agent work and data access inside Agnes Harness.

The entry is also a useful example of how post-training is being folded into agent platforms. The workbench records training progress, loss curves, GPU status, evaluation results and model artifacts in the same workspace as the agent conversation, rather than in a separate training dashboard. That reduces handoffs, but it also means the workflow inherits the plugin's young interfaces and the harness's permission model.

## Key Features

- Five training modes: supervised fine-tuning, continued pretraining, DPO, GRPO reinforcement learning and SWE-RL for software-engineering tasks.
- Data management, training, evaluation and deployment in one workbench, with model artifact downloads.
- Native approval prompts for training runs, deployment changes and model retirement; permissions are rechecked before execution.
- Agent assistance for monitoring runs, inspecting results and tracking progress from chat.
- Evaluation against custom question sets and acceptance criteria, with experiment comparisons and training-history views.
- Compute-graph replay and per-operator timing comparisons for supported training runs.
- Open-source base harness and plugin, with bilingual documentation and a plugin-market installation path.

## Architecture / How It Works

Agnes Harness is a pluggable agent harness; the post-training workbench is an application plugin rather than a separate service. The plugin talks to the Agnes platform through a typed REST client, while agent skills and tools use MCP. In the harness, the plugin exposes only a small set of tools at first and lets the host discover the rest on demand. That keeps the initial context small, but it means the tool surface depends on the harness version.

Workbench state is split between local task records and the platform account. Recent accounts and project selections are remembered; task records are isolated by platform identity, and stale requests after an account switch are rejected. Training jobs are followed through progress and status cards, and users approve actions before a job starts or a model is retired. The plugin also tracks a versioned history of model weights, and the 0.24.0 release added compute-graph replay, per-operator timing and checkpoint and upload history. The base harness describes itself as a developer preview, so deployment should expect interface changes.

## Getting Started

The intended path is to install Agnes Harness, open the sidebar plugin market, search for the post-training plugin, confirm its permissions and enable it. The plugin repository also carries English and Chinese READMEs and a changelog for installing from Git or running the workbench against the platform. You need an Agnes platform account or API key and, for hosted runs, a project with available cloud compute.

Start with a small supervised fine-tuning job and an evaluation set you already trust, then inspect the task cards, logs and metrics before increasing model size or changing the training method. If you plan to self-host, verify that your harness version satisfies the plugin's runtime API range, and budget for the GPU capacity separately because the repository does not publish hosted compute pricing.

## Use Cases

1. **Existing Agnes Harness teams**: add post-training to an agent platform your team already uses, without standing up a separate training control plane.
2. **Approval-heavy enterprise work**: keep training, deployment and model retirement behind human approval while retaining an audit trail of who approved which action.
3. **Specialized open-model pilots**: test SFT, DPO or GRPO on an open model, evaluate against a custom question set, and export the weights if you decide to leave the hosted service.

## Strengths

- Training, evaluation and deployment share one workspace with the harness that runs the agent, which cuts the number of handoffs and credentials to manage.
- Approval checks are built into the workflow rather than added later, which is rare among open-source fine-tuning tools.
- The plugin and base harness are open source under Apache-2.0, so teams can inspect the integration and run the harness themselves.
- It supports a broad set of methods, including continued pretraining and SWE-RL, rather than only LoRA SFT.

## Limitations / When NOT to Use

- The plugin is at version 0.24.1, was created on 2026-12-08 and had 2 GitHub stars when checked; the base harness is a developer preview, so interfaces and permissions may change.
- It is not a standalone tool. If your team does not run Agnes Harness, adopting this workbench means adopting another runtime first.
- Hosted compute rates, SLAs and data-processing terms are not published in the plugin repository; verify them with Agnes before sending proprietary datasets or running a large job.
- The documentation is bilingual and some detailed release notes are Chinese-first. English web UI and README text exist, but teams outside that language context should test the workbench before standardizing on it.
- No independent benchmark or third-party review of training quality was found on 2026-12-28; results reported by Agnes are vendor claims.

## Integration Patterns

- Use the workbench inside an existing Agnes Harness deployment when the data, tools and agent loop already live there; keep datasets and evaluation sets outside the plugin as well so they can be reused if you change trainers.
- Export trained weights and record the base model, adapter type, training recipe and evaluation results in your own registry before retiring the hosted deployment.
- Compare with OpenPipe ART, Unsloth and Axolotl when you need a standalone training stack; choose this plugin only if harness integration and approval flow are the deciding requirements.
- Review the plugin's MCP tools and permission set on each upgrade, because the harness and plugin version must stay compatible.

## Resources

- [Agnes Harness Post-Training Workbench repository](https://github.com/AgnesAI-Labs/agh-app-posttrain)
- [Agnes Harness repository](https://github.com/AgnesAI-Labs/agnes-harness)
- [Agnes Harness organization](https://github.com/AgnesAI-Labs)

## Buzz & Reception

The launch was covered on 2026-12-25 to 2026-12-28 in Chinese tech media and by AI Market Watch, which reported that Agnes opened its internal post-training workflow and released the harness and workbench plugin source on GitHub. Agnes also presented the harness at the MEET2027 conference on 2026-12-28, according to BlockEdge. The base harness has a large GitHub following, but the post-training plugin itself is very new and had 2 stars on 2026-12-28; no independent review or benchmark was found.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
