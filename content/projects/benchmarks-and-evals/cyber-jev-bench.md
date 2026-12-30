---
id: cyber-jev-bench
name: Cyber-Jev-Bench
version_tracked: "V1.0"
artifact_type: platform
category: evaluation
subcategory: evaluation
description: "Cybersecurity decision benchmark with separate text and vision leaderboards, seven core domains, and offline scoring tools"
github_url: "https://github.com/inclusionAI/cyber-jev-bench"
license: "MITNC-1.0 (MIT + No Claude)"
primary_language: Other
org_or_maintainer: "Ant AI Security Lab (inclusionAI)"
tags: [evaluation, security, benchmark, reasoning, vision]
maturity: experimental
cost_model: open-source
github_stars: 27
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://github.com/inclusionAI/cyber-jev-bench/tree/main/docs"
demo_url: "https://huggingface.co/spaces/inclusionAI/cyber-jev-bench"
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, vision, reasoning]
relation_to_stack: [study-and-reference, deploy-as-is]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Cybersecurity decision benchmark and public leaderboard that scores text and vision models on policy-grounded security judgments."
best_for:
  - "You evaluate security copilots or SOC triage models and need decision-oriented tasks across endpoint, network, application, identity, supply-chain, data, and agent security."
  - "You want separate text and vision tracks with a published Security Index and offline scripts that can score local predictions."
  - "You need a benchmark whose items are private and manually reviewed, reducing the chance that public answer keys leak into model training."
avoid_if:
  - "You need the underlying questions or answer keys for independent reproduction; evaluation items, keys, and individual predictions remain private and only aggregate leaderboard files are published."
  - "You require a permissive standard MIT or Apache license for commercial redistribution; the project uses MITNC-1.0, a source-available license with an added condition, so review the terms first."
  - "Your task is general cybersecurity knowledge QA rather than operational decisions under uncertainty; this benchmark scores decision choices and policy application."
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Leaderboard V1.0 published 2026-12-25; repo created 2026-12-24 (27 stars, JavaScript). Read README and MITNC-1.0 LICENSE on 2026-12-28; text 92,980 questions, vision 64,414, items and answers private. No scoring run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Cyber-Jev-Bench is a cybersecurity decision benchmark from Ant AI Security Lab and the inclusionAI organisation. Its V1.0 leaderboard, published on 2026-12-25, ranks 127 models on 92,980 text questions and 60 models on 64,414 vision questions across separate tracks. The benchmark focuses on security decisions rather than recall: each task asks a model to interpret evidence, reason about context, and apply a policy when an administrator and an intruder could run the same command.

## Why it's in the Arsenal

Security evaluations often measure whether a model can name a vulnerability class or reproduce a CVE explanation. Operational security work depends on a different behaviour: deciding whether a process is malicious, whether an agent may call a tool, whether a certificate and route are trustworthy, or whether a dataset should be redacted. Cyber-Jev-Bench organises those judgments into seven domains and adds a vision track for screenshots, alerts, and interface evidence. Its private item set and public aggregate results make it a useful reference for teams comparing security-tuned models without exposing answer keys.

## Architecture

The V1.0 suite contains more than 200 security decision tasks drawn from public datasets, open-source security projects, and real-world operations, then expands into large private text and vision evaluation pools. The seven core domains cover endpoint and workload security, network and communications security, application security, identity and access, software and supply-chain security, data security, and AI application and agent security. Each domain score is the mean of chance-adjusted task scores. The Security Index is `80% × Core Domains + 20% × New Domains`, with equal weights inside each group and rankings computed on unrounded scores. The repository contains the leaderboard site build, aggregate JSONL results, verification scripts, and offline scoring tools; the site build uses only the Python standard library and can run offline.

## Ecosystem Position

Compared with [Inspect Evals](./inspect-evals.md) and [AgentCompass](./agentcompass.md), which provide broad libraries of capability and agent tasks, Cyber-Jev-Bench narrows the scope to security decisions and publishes a dedicated leaderboard for text and vision tracks. It overlaps with [Terminal-Bench](./terminal-bench.md) on AI agent security and tool-use questions, but its items are multiple-choice-style decision judgments rather than long-horizon container tasks. It is not an attack simulator or red-team harness; teams that need exploit generation or environment interaction should combine it with a separate evaluation stack and use this project for decision-quality comparison.

## Getting Started

```bash
# Build the leaderboard snapshot and static site offline (Python 3.10+)
python3 scripts/snapshot.py
python3 scripts/build_site.py --out dist/site
python3 scripts/verify_hub.py --site dist/site

# Open dist/site/index.html in a browser to inspect text and vision profiles
```

Model submissions go through the repository's issue, pull-request, or Hugging Face discussion templates. Offline scoring scripts can evaluate local predictions, but those local results do not affect official rankings.

## Key Use Cases

1. **Security-model procurement**: compare candidate models on decision tasks that resemble SOC triage, access review, supply-chain prioritisation, and agent-tool approval.
2. **Text versus vision capability planning**: use the separate leaderboards to see whether a model that performs well on text security evidence also handles screenshots and visual alerts.
3. **Agent-safety benchmarking**: inspect the D7 AI application and agent-security domain when selecting models for tool calls, prompt-injection resistance, or data-disclosure decisions.
4. **Local score auditing**: run the published offline tools on your own predictions to inspect component scores before deciding whether to submit a model.

## Strengths

- Focuses on decisions and policy application across seven concrete security domains rather than on trivia recall.
- Publishes separate text and vision leaderboards with explicit weighting and chance-adjusted domain scores.
- Keeps evaluation items, answer keys, and individual predictions private while releasing aggregate results and offline scoring scripts.
- Backed by an industry security lab and includes a reproducible static-site build that works without network access.

## Limitations

- Because the evaluation items and answer keys are private, external teams cannot independently recompute official leaderboard scores from source questions.
- The source-available MITNC-1.0 license adds a condition beyond MIT; organisations should review it before redistribution or commercial integration.
- The benchmark is young, with a V1.0 release and a small public repository, and leaderboard composition can change as new domains and submissions arrive.
- Scores cover security decisions in text and vision, not exploit execution, incident-response latency, tool-use safety in live environments, or cost under production traffic.

## Relation to the Arsenal

Cyber-Jev-Bench belongs in the benchmark-and-eval phase beside [Inspect Evals](./inspect-evals.md) and [AgentCompass](./agentcompass.md) for broad evaluation infrastructure, and beside [Terminal-Bench](./terminal-bench.md) for execution-based agent tests. Use this project when the evaluation question is security judgment quality; pair it with runtime guardrail and observability entries when the question is what happens during live agent execution.

## Resources

- [GitHub repository](https://github.com/inclusionAI/cyber-jev-bench)
- [Hugging Face leaderboard](https://huggingface.co/spaces/inclusionAI/cyber-jev-bench)
- [Documentation directory](https://github.com/inclusionAI/cyber-jev-bench/tree/main/docs)
- [Scoring and ranking](https://github.com/inclusionAI/cyber-jev-bench/blob/main/docs/SCORING.md)
- [License](https://github.com/inclusionAI/cyber-jev-bench/blob/main/LICENSE)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
