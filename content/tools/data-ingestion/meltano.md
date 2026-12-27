---
id: meltano
name: Meltano
type: tool
job:
  - web-scraping
description: Open-source ELT engine built on Singer taps and targets, with declarative YAML pipelines and 600+ connectors
url: https://meltano.com/
cost_model: open-source
pricing_detail: "MIT-licensed Meltano Open is free to self-host; Meltano Cloud is a paid managed service with a 30-day, 100-compute-hour trial."
tags:
  - data
  - self-hosted
  - cloud
  - orchestration
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: "Open-source engine is free to self-host; the managed Cloud trial includes 100 compute hours over 30 days and 600+ connectors."
self_hostable: true
open_source: true
source_url: https://github.com/meltano/meltano
docs_url: https://docs.meltano.com/
github_url: https://github.com/meltano/meltano
alternatives:
  - airbyte
  - dlt
  - dagster
  - prefect
integrates_with:
  - dagster
  - prefect
  - airbyte
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Clear code-first ELT model for teams comfortable with Singer plugins and YAML; managed orchestration and support are stronger in competing platforms."
status: active
phase: data-ingestion
audience:
  - production
best_when:
  - "You want version-controlled ELT pipelines defined in YAML and Git, with extractors and loaders installed from a package hub."
  - "Your team prefers a self-hosted Python CLI over a heavier visual control plane."
avoid_when:
  - "You need event streaming or sub-second delivery; Meltano is built around batch ELT runs."
  - "You want a fully managed ingestion service with no infrastructure ownership; that is a separate Cloud purchase."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against docs.meltano.com, meltano.com/pricing and the GitHub repo; MakerStack review (https://makerstack.co/reviews/meltano-review placement and affiliate funded, disclosed) confirms the MIT-licensed, Git-native Singer ELT workflow and connector-quality limits. No pipeline run performed."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Meltano is a declarative, code-first data integration engine built on the Singer specification of taps and targets. Pipelines are defined in a project directory, with plugins installed from Meltano Hub and runs orchestrated through a command-line interface or a scheduler. Extractors and loaders run as separate Python processes; the CLI coordinates the workflow and the destination stores the resulting dataset. The open-source edition is self-hosted; Meltano also sells a managed Cloud platform with compute-hour pricing.

## Why It's in the Arsenal

Teams that treat data pipelines as code want the extractor configuration, schedule, and transformation steps in version control rather than in a vendor UI. Meltano provides that workflow with a large connector hub and a plugin model that lets engineers build custom taps and targets with an SDK. It is a useful alternative to Airbyte for teams that prefer CLI-first ELT and already run Python or container orchestration.

## Key Features

- YAML-defined extractors, loaders, transforms, and schedules inside a Git-tracked project.
- Singer-based plugin ecosystem with 600+ connectors in Meltano Hub.
- CLI commands for initialising projects, adding plugins, and running pipelines.
- Meltano SDK for building custom taps and targets.
- Self-hosted open-source engine plus a managed Cloud service with compute-hour billing.

## Architecture / How It Works

A Meltano project contains `meltano.yml`, which declares which plugins are installed and how they run. Extractors emit Singer-formatted records and state messages; loaders consume that stream into a destination. `meltano run` executes a pipeline, persisting state between runs to support incremental sync. The CLI installs plugin environments and can hand execution to an orchestrator such as Airflow, Dagster, or Prefect. Meltano Cloud runs the same project model on hosted infrastructure and bills by compute hours.

## Getting Started

Install Meltano with pipx and initialise a project:

```bash
pipx install meltano
meltano init my-project
cd my-project
meltano add extractor tap-github
meltano add loader target-jsonl
meltano run tap-github target-jsonl
```

Most extractors need source credentials in environment variables; see each plugin's settings in Meltano Hub and `.env`.

## Use Cases

1. **Warehouse ingestion**: replicate SaaS or database data into a warehouse on a schedule with extractor config stored in Git.
2. **Custom source integration**: build a Singer tap with the Meltano SDK when a needed source has no maintained connector.
3. **Local development of ELT pipelines**: run the same project definition on a laptop and in production orchestration, reducing environment drift.

## Strengths

- Pipeline definitions live in YAML and version control, which makes review, rollback, and environment promotion straightforward.
- The plugin hub and SDK cover both common connectors and custom sources.
- The core is MIT-licensed and self-hostable, with an optional managed Cloud path.

## Limitations / When NOT to Use

Meltano is batch-oriented and built around Singer streams; event-driven or streaming use cases need a different tool. Connector quality varies across the Hub, and an extractor can break when an upstream API changes, shifting maintenance to your team. Self-hosting means owning Python environments, schedules, secrets, and observability. Meltano Cloud is a paid managed product with a 30-day, 100-compute-hour trial, not a free hosted tier. The official pricing page describes the open-source foundation and Cloud pricing differently, so confirm current packaging before standardising on a deployment model.

## Integration Patterns

- Commit the Meltano project and lock plugin versions so a connector update is a reviewed change rather than an automatic surprise.
- Use Meltano for extraction and loading, and a warehouse-native tool for transformation so compute stays near the data.
- Trigger `meltano run` from Airflow, Dagster, or Prefect when pipelines need retries, alerting, and dependency graphs across systems.
- Store secrets in a secret manager or `.env` excluded from Git. Validate each extractor's API contract in CI with a sample stream, and fail the workflow on schema drift before loading the dataset.

## Resources

- [Meltano](https://meltano.com/)
- [Pricing](https://meltano.com/pricing/)
- [Documentation](https://docs.meltano.com/)
- [GitHub repository](https://github.com/meltano/meltano)

## Buzz & Reception

The GitHub repository showed 2,707 stars, MIT licensing, and a last push on 2026-12-25 via ungh.cc on 2026-12-26. The official docs describe the open-source engine, plugin hub, and Cloud service. MakerStack's review (placement and affiliate funded, disclosed) covers the MIT licence and connector-quality limits; no pipeline run was performed for this review.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
