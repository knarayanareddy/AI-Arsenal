---
id: provael
name: Provael
type: tool
job:
  - security-and-guardrails
  - evaluation
description: Open-source red-team CLI with paid independent assessments for AI policy and embodied-agent safety
url: https://www.provael.com
cost_model: freemium
pricing_detail: Apache-2.0 red-team CLI free; Checkpoint Report $1,950 fixed; red-team assessments from $5,000 founding rate; assurance subscription $30,000/yr.
tags:
  - security
  - agents
  - evaluation
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: Apache-2.0 CLI and every attack family are free to run locally; fixed-fee checkpoints, assessments and assurance are optional services.
self_hostable: true
open_source: true
source_url: https://github.com/provael/provael
docs_url: https://www.provael.com/docs
github_url: https://github.com/provael/provael
alternatives:
  - garak
  - pyrit
  - fuzzyai
  - inspect-ai
integrates_with:
  - garak
  - pyrit
  - inspect-ai
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Good fit for teams that need reproducible policy red-teaming with audit artifacts; its embodied-AI focus and paid services narrow the audience.
status: active
phase: evaluation-and-observability
audience:
  - production
  - research
best_when:
  - You need a reproducible red-team CLI that reports attack success with a benign control and can gate CI through SARIF output.
  - Your safety work involves embodied agents, simulators or policies that benefit from fixed-scope external measurement.
  - You want free local testing first and optional paid evidence reports when auditors require a third-party run.
avoid_when:
  - You need broad web-application penetration testing rather than policy and embodied-agent red teaming, since Provael targets an AI-specific attack surface.
  - You require a permanent free hosted service with dashboards; the free part is a local CLI, while reports and assurance are paid.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: provael.com, provael.com/pricing/docs and github.com/provael/provael; Apache-2.0 CLI, attack families, ASR with benign control, SARIF/OSCAL/CycloneDX, GitHub Action gate, reports $1,950. Third-party OECD.AI catalogue record: https://oecd.ai/en/catalogue/tools/provael No hands-on test.'
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Provael is an open-source red-team CLI plus paid assurance services for AI policies and embodied agents. The free Apache-2.0 tool runs attack families locally, reports attack success against a benign control, and emits SARIF, OSCAL and CycloneDX ML-BOM artifacts that can gate CI. The company sells fixed-scope checkpoint reports, assessments and an annual assurance subscription.

## Why It's in the Arsenal

AI red-team results are often hard to compare or attach to compliance evidence. Provael pairs a scriptable local CLI with reproducible controls and machine-readable artifacts, which makes safety testing easier to repeat across model or policy changes.

## Key Features

- Apache-2.0 CLI installable with `pip install provael`.
- Attack families with attack-success rate, benign control and confidence interval.
- SARIF, OSCAL and CycloneDX ML-BOM outputs for CI and evidence pipelines.
- GitHub Action gate and local Ed25519 attestation.
- Embodied AI Security Top 10 coverage and paid checkpoint or assurance services.

## Architecture / How It Works

The CLI loads a policy or agent configuration, selects attack families and runs them against a supported simulator or task set. For each test it records whether the attack succeeded and compares that to a matched benign control, reducing the chance of reading normal task failure as safety failure. Results are written as structured reports plus machine-readable SARIF, OSCAL and ML-BOM files. Local runs can be attested with Ed25519; paid engagements add a written protocol, per-trial traces and a human-led report.

## Getting Started

Install the package with `pip install provael` and run the quickstart against a supported simulator or sample policy. Add the scan to CI and fail the job on the configured attack-success threshold while keeping the benign control visible. Read the published measurement freshness note before citing any benchmark number; run against your current release, not an old result.

## Use Cases

- Gating policy or prompt changes in CI with a repeatable red-team baseline.
- Producing SARIF and ML-BOM evidence for an internal security review.
- Commissioning a fixed-price checkpoint run before a regulator or customer audit.

## Strengths

- Free local CLI makes reproducible red-team testing accessible without a sales process.
- Benign controls and confidence intervals make attack-success numbers easier to interpret.
- Machine-readable security artifacts plug into existing CI and governance pipelines.
- Clear separation between free tooling and optional paid assurance.

## Limitations / When NOT to Use

Provael is a newer, specialized product; its published model measurement in December 2026 was flagged on its own pricing page as past a seven-day freshness window, which shows how quickly policy results age. The approach is built around supported simulators, task sets and embodied-AI policy coverage, so it is not a general-purpose application or network penetration test. Paid checkpoint and assessment scopes are fixed, and assurance subscriptions are significant commitments. Independent reproduction of the tool's measurement quality was not verified for this entry.

## Integration Patterns

- Run the free CLI in CI on every policy change and store SARIF alongside build artifacts.
- Pair local scans with Garak or PyRIT suites for broader prompt and model attack coverage.
- Use the paid Checkpoint Report only when an auditor needs a defined third-party protocol and evidence pack.
- Track attack-success and false-positive rates over releases to detect safety drift.

## Resources

- [Provael pricing](https://www.provael.com/pricing)
- [Provael documentation](https://www.provael.com/docs)
- [GitHub repository](https://github.com/provael/provael)
- [OECD.AI catalogue record](https://oecd.ai/en/catalogue/tools/provael)

## Buzz & Reception

Provael publishes its pricing, open-source CLI and evidence-format details directly; the OECD.AI catalogue holds a third-party record of the tool ([OECD.AI](https://oecd.ai/en/catalogue/tools/provael)). This review uses official pages and the catalogue record; no red-team run was performed. Treat its own benchmark numbers as time-sensitive and rerun on the version you ship.
