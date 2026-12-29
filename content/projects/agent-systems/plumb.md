---
id: plumb
name: Plumb
version_tracked: "v1.0.1"
artifact_type: platform
category: agents
subcategory: multi-agent
description: "Open-source multi-agent vulnerability research system that deploys a target in an isolated lab and verifies exploit chains before reporting"
github_url: "https://github.com/Exploit-Garbage/Plumb"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "Exploit-Garbage"
tags: [agents, security, orchestration, reasoning, tool-use]
maturity: beta
cost_model: open-source
github_stars: 986
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://docs.superhuman.com/@plumb/plumb-official-documentation-english"
demo_url: "https://0day-rubbish.com/blog"
paper_url: null
paper_id: null
phase: agent-system
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Multi-agent security-research orchestrator that pairs a deterministic Python host kernel with Codex-based specialist agents and evidence-gated PoCs"
best_for:
  - "You need to audit a closed-source service you own in an isolated lab and want deployment, static and dynamic analysis plus PoC replay in one workflow."
  - "You want to generate lossless SFT/DPO trajectories from authorized vulnerability research runs for training security agents."
avoid_if:
  - "You need a general-purpose code assistant or have no isolated lab and written authorization; Plumb is dual-use and deployment-first."
  - "You want a lightweight scanner; Plumb assumes Docker, a model endpoint, lab SSH access and long-running multi-agent sessions."
alternatives: [strix, decepticon, vulnclaw]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-12; 986 stars; pushed 2026-12-27; Apache-2.0; Python; v1.0.0 released 2026-12-12, v1.0.1 on 2026-12-17. README documents dual-use scope and Docker flow. No lab run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Plumb is a multi-agent orchestration system for authorized vulnerability research against closed-source software that can be deployed in an isolated lab. A deterministic Python host kernel coordinates specialist agents built around Codex CLI: it provisions the target, restores bytecode or binaries into readable form, inventories reachable interfaces, runs static and dynamic audit waves, builds exploit chains, and requires independent replay or falsification before a proof of concept is accepted. The repository also publishes a reasoning-trace dataset intended for training security agents.

## Why it's in the Arsenal

Security research is a useful stress test for agent architecture because findings are easy to hallucinate and hard to verify. Plumb makes verification part of the control plane: deployment readiness, live probing with A/B controls, structured artifacts and blind replay gates sit between an agent's claim and a report. It also connects agent orchestration to post-training by exporting typed reasoning traces. The project was open-sourced on 2026-12-12, reached 986 stars by 2026-12-28 and shipped v1.0.1 on 2026-12-17.

## Architecture

The system separates a Python host kernel from Codex-based reasoning agents. A conductor plans work from evidence and dispatches stack-specific specialists over a structured artifact bus rather than sharing unbounded chat history. The documented execution spine starts with a deployment engineer that provisions the target and checks readiness, followed by an extractor, code restorer and API extractor that recover code and reachable endpoints. Parallel static audit waves dispatch vulnerability, credential and software-composition specialists; a dynamic prober validates candidates against the running service with A/B controls and pivots when a candidate is refuted. A chain analyst assembles multi-step exploits, a PoC author produces standalone reproduction scripts, and independent `review_attack_validator` and `review_falsifier` stages replay or reject the result using host-observed SHA-256 evidence receipts. Session traces use the `expert-trace/v1` format and can be exported as OpenAI or ChatML messages with tool schemas and reasoning content.

## Ecosystem Position

Plumb sits beside [Strix](./strix.md), [Decepticon](./decepticon.md) and [VulnClaw](../benchmarks-and-evals/vulnclaw.md) in the autonomous security category, but it is narrower and more deployment-centric. Strix focuses on agentic application security testing, Decepticon targets offensive security workflows, and VulnClaw is a penetration-testing CLI; Plumb instead models a research lab with real target deployment, evidence-gated verification and trace export for model training. It is not an alternative to static analyzers or bug-bounty platforms: it orchestrates them as tools inside an authorized lab workflow.

## Getting Started

The recommended path uses the official multi-architecture Docker image and requires an authorized lab host plus an LLM endpoint. Use placeholders and keep `.env` private:

```bash
docker pull ghcr.io/exploit-garbage/plumb:latest
mkdir -p workspace
cat > .env <<'EOF'
PLUMB_PRODUCT=example-product
PLUMB_MODEL_BASE_URL=<your-model-base-url>
PLUMB_MODEL_NAME=<model-name>
PLUMB_MODEL_API_KEY=<model-key>
PLUMB_LAB_HOST=192.0.2.10
PLUMB_LAB_PASSWORD=replace-with-lab-password
EOF
chmod 600 .env
docker run --rm --init --shm-size=1g --env-file .env -v "$PWD/workspace:/workspace" \
  ghcr.io/exploit-garbage/plumb:latest \
  --product example-product start --workflow adaptive \
  --scope "192.0.2.10:/product/example-product" \
  --goal "Authorized security research on example-product in an isolated lab. Verify findings with live evidence first."
```

The README recommends at least 20 GB free disk space for persisted databases and traces and 4 GB RAM. Run `docker compose up -d` to expose the local control-plane API.

## Key Use Cases

1. **Authorized audit of a self-hosted product**: point Plumb at a lab deployment of software you own, let it recover runtime code and map endpoints, then keep only findings that survive independent replay.
2. **False-positive reduction**: use dynamic probers and blind validators to refute static candidates before an analyst spends time on a report.
3. **Security-agent training data**: export long-horizon runs, filter them by context window, and use the lossless traces for SFT or DPO experiments.
4. **Repeatable lab evaluation**: compare models or prompts on the same target deployment with a consistent artifact schema and evidence receipts.

## Strengths

- Separates deterministic orchestration from agent reasoning, which limits runaway chat context and makes gate outcomes auditable.
- Validates findings against a live deployment instead of trusting static candidates or single-agent claims.
- Exports complete reasoning and tool traces in a framework-neutral format for post-training.
- Ships a Docker image that bundles Python, SQLite, Codex CLI, ripgrep and a Web console, reducing host setup drift.
- Documents a clear authorized-research scope and a private-lab operating model.

## Limitations

Plumb is early infrastructure with narrow permitted use: run it only against software you own or have explicit permission to assess, inside a private environment. Its impact figures, including 180+ advisories, 15+ confirmed CVEs and a sub-$10 cost per 0-day, are author-reported and were not independently audited for this entry. The control plane depends on a capable model endpoint, SSH-reachable target host, persistent disk and a substantial runtime budget, so operating it costs more than a local static checker. Validation gates can still miss flaws, and the exported reasoning traces may contain target-specific details that must be reviewed before training. I did not deploy a target or run the pipeline.

## Relation to the Arsenal

Plumb belongs with the security-focused agent systems [Strix](./strix.md), [Decepticon](./decepticon.md) and [VulnClaw](../benchmarks-and-evals/vulnclaw.md). It is also relevant to evaluation and post-training entries because its trace export turns long agent runs into training assets, and to observability work because its evidence receipts and gate outcomes are the audit trail. Teams without a lab should start with a scanner or a narrower evaluation harness rather than adopting a deployment-first research orchestrator.

## Resources

- [GitHub repository](https://github.com/Exploit-Garbage/Plumb)
- [Official documentation](https://docs.superhuman.com/@plumb/plumb-official-documentation-english)
- [Research blog and advisories](https://0day-rubbish.com/blog)
- [Reasoning trace dataset](https://huggingface.co/datasets/PlumbDataset/plumb-reasoning-traces)
- [Security policy](https://github.com/Exploit-Garbage/Plumb/blob/main/SECURITY.md)
