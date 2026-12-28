---
id: faros
name: FAROS
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Blueprint-driven multi-agent research runtime that links research contracts, experiments, ReviewX evidence audits and revisions"
github_url: "https://github.com/OpenNSWM-Lab/FAROS"
license: MIT
primary_language: Python
org_or_maintainer: OpenNSWM-Lab
tags: [agents, research, planning, stateful]
maturity: beta
cost_model: open-source
github_stars: 3001
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-10-21"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [reasoning, general-purpose]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "Research orchestration system that pairs a multi-agent pipeline with explicit contracts and claim-to-evidence review"
best_for:
  - "You want a research agent workflow that keeps hypotheses, variables, acceptance criteria and evidence linked from plan to paper"
  - "You need structured revisions where a review finding becomes a traceable change to a plan, experiment or manuscript"
  - "You are comparing human-in-the-loop automated research architectures and want a blueprint-based runtime"
avoid_if:
  - "You need a general-purpose coding or business agent; FAROS is specialized for research workflows"
  - "You cannot operate a multi-service application or read Chinese-first documentation comfortably"
  - "You expect fully autonomous publication without researcher approval at key decision points"
upstream_dependencies: []
downstream_consumers: []
alternatives: [gpt-researcher, stanford-oval-storm]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README in Chinese and English plus ungh.cc (3,001 stars; MIT; push 2026-10-21). Independent: finds.dev source review (June 2026, https://finds.dev/repo/OpenNSWM-Lab/FAROS) calls the architecture modular but the release candidate mostly scaffolding around one workflow. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

FAROS is a multi-agent research system that links research questions, executable experiments and verifiable findings in one workflow. It connects ideation, literature search, experiment planning, code implementation, result analysis, paper writing and evidence auditing. The README frames the design around three mechanisms: research contracts that align execution conditions, ReviewX to check claims against evidence, and feedback compilation that turns review findings into structured revisions.

## Why it's in the Arsenal

Automated research systems often generate plausible text without preserving why a claim is believed. FAROS makes the evidence chain a first-class part of the workflow. A PlanPackage records objectives, hypotheses, variables, constraints, artifacts and acceptance criteria; ReviewX ties paper claims to literature, metrics and figures; and a human researcher approves consequential changes. That structure is useful whenever an agent's output must be audited later.

## Architecture

The README describes four runtime concepts: Blueprints define workflows, Capabilities perform research tasks, Profiles organize execution settings, and Providers connect models, tools, execution and human decisions. Typed handoffs carry research intent, execution state and evidence references between modules. A unified Provider layer allows models, tools, data sources and workflows to be configured separately.

The research loop runs Idea to PlanPackage to Code to Experiment to Paper to ReviewX, then branches on a researcher decision. Confirmation ends with recorded outputs; a revision produces structured changes that can update the plan, rerun an experiment or revise the manuscript, followed by another evidence audit. Research contracts validate fields and evidence references. ReviewX extracts claims and links them to literature, experiment metrics and figures using a mix of programmatic checks and model-assisted review. Feedback compilation records target fields, before/after values, rationale and evidence so a change is reviewable rather than an unstructured comment. The workbench adds background ideation and planning jobs, research history, linked artifacts, review comparisons and bilingual navigation.

## Ecosystem Position

FAROS competes with research-agent pipelines such as AutoResearchClaw, GPT Researcher and STORM, and overlaps with them on literature collection and drafting. Compared with GPT Researcher, which centers on a cited report, FAROS extends through experiment code, metrics and a claim-to-evidence audit. Compared with AutoResearchClaw's 23-stage paper pipeline, FAROS exposes a more explicit research-contract and revision model, with ReviewX as the audit layer. Compared with general agent frameworks such as LangGraph, FAROS supplies research-specific state and artifacts rather than only a graph runtime. It is not a lab notebook, a model provider or an autonomous replacement for a researcher.

## Getting Started

The README includes Chinese and English sections and points to `deploy/README.md` for deployment. The application starts a backend API and a frontend workbench on local ports; provider credentials and runtime settings are scoped to the signed-in account. Review the contracts documentation under `backend/app/contracts/README.md` before changing research objects, because the workflows depend on those typed fields.

```bash
git clone https://github.com/OpenNSWM-Lab/FAROS.git
cd FAROS
# Follow deploy/README.md for dependencies, services and startup commands.
```

Start with a small research question, approve the initial PlanPackage and inspect the ReviewX findings before letting the loop revise a plan or rerun an experiment.

## Key Use Cases

1. **Reproducible literature-and-experiment study**: record hypotheses and acceptance criteria, run code experiments and trace each reported result to its metric artifact.
2. **Evidence audit of a draft**: let ReviewX map claims in a manuscript to citations, numbers and figures and flag mismatches for researcher review.
3. **Structured iteration**: turn a reviewer finding into a field-level change, rerun the affected stage and compare both review passes.

## Strengths

- Research contracts encode objectives, variables, constraints and acceptance criteria as typed objects instead of prose notes.
- ReviewX provides a named evidence-audit step that links claims to literature, metrics and figures.
- Feedback compilation records before/after values, rationale and evidence for each revision, improving traceability.
- Human decisions remain explicit at plan approval, result confirmation and revision stages.

## Limitations

- Documentation is Chinese-first, and the English section is shorter; operators may need both to configure providers and deployment.
- The project is early and last pushed in October 2026, so APIs, contracts and deployment files may change.
- ReviewX combines programmatic checks with model-assisted review; neither proves that an experiment or manuscript is correct.
- Running experiments, storing artifacts and invoking multiple models require compute, credentials and ongoing maintenance.
- No independent reproduction or production case study was verified for this entry; claims in the README are project-authored.

## Relation to the Arsenal

FAROS sits in agent-systems near AutoResearchClaw, GPT Researcher and STORM. It is a reference architecture for evidence-linked, human-gated research agents, and a natural companion to observability and evaluation entries that record model calls and artifact provenance. Use it when traceability from claim to evidence matters more than raw drafting speed.

## Resources

- [GitHub repository](https://github.com/OpenNSWM-Lab/FAROS)
- [Deployment guide](https://github.com/OpenNSWM-Lab/FAROS/blob/main/deploy/README.md)
- [Research contracts](https://github.com/OpenNSWM-Lab/FAROS/blob/main/backend/app/contracts/README.md)
