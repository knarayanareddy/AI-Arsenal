---
id: junie
name: Junie
type: tool
job:
  - prototyping
description: "JetBrains coding agent with a terminal CLI and an IDE-local mode built on the IntelliJ engine, with bring-your-own-key models"
url: "https://junie.jetbrains.com/"
cost_model: freemium
pricing_detail: "Free to start with bring-your-own-key models across 10+ providers and no credit card or subscription required; provider usage is billed separately."
tags:
  - code-gen
  - agents
  - tool-use
  - local
free_tier: true
free_tier_limits: "Free to start with bring-your-own-key models; no credit card or subscription is required, and model providers bill their own usage."
maturity: beta
stack:
  - polyglot
self_hostable: false
open_source: false
source_url: null
docs_url: "https://junie.jetbrains.com/docs/"
github_url: null
alternatives:
  - claude-code
  - openai-codex-cli
  - gemini-cli
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Strong fit for JetBrains users who want an IDE-native agent plus a terminal CLI; it is proprietary and its benchmark claims are vendor-published."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You work in IntelliJ IDEA, PyCharm, WebStorm, or another JetBrains IDE and want an agent integrated with the IDE's project model."
  - "You want to choose among 10+ models with your own API keys rather than a fixed vendor model."
  - "You want both a terminal coding agent and an IDE-local agent from the same vendor."
avoid_when:
  - "You need an open-source agent you can audit and modify, because Junie is a proprietary JetBrains product."
  - "Your team standardises on VS Code or Cursor, since Junie Local is built for JetBrains IDEs, though Junie CLI runs in any terminal."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against junie.jetbrains.com, /llms.txt and /docs. Free start with BYOK across 10+ models; CLI and Local in JetBrains IDEs; IntelliJ IDEA engine; vendor SWE-Rebench claims; SOC 2. Independent: GearScored review (2026-12-24; https://gearscored.com/jetbrains-junie). No hands-on test."
corresponding_project_entry: null
---

## Overview

Junie is JetBrains' AI coding agent, available as Junie CLI in the terminal and Junie Local inside JetBrains IDEs. It supports more than 10 models through bring-your-own-key configuration, lets users review and approve edits as the agent works, and starts free without requiring a credit card or subscription. The product is built on the same IntelliJ IDEA engine that powers JetBrains IDEs.

## Why It's in the Arsenal

Developers who work in JetBrains IDEs often run a separate terminal coding agent that lacks the IDE's project model. Junie connects the agent to the IntelliJ platform for navigation, refactoring, and inspection, while also offering a CLI for terminal workflows. BYOK support means a team can use existing model contracts instead of committing to one provider. The tradeoff is that the agent remains proprietary and many capability claims come from JetBrains' own materials.

## Key Features

- Junie CLI in the terminal, installed by script on macOS/Linux or PowerShell on Windows, plus Junie Local inside JetBrains IDEs.
- Bring-your-own-key access to more than 10 models.
- Review, guide, and approve changes while the agent works, keeping edits under user control.
- Custom rules, tools, and workflows that adapt to an existing team process.
- JetBrains security and compliance practices, including SOC 2 certification.

## Architecture / How It Works

Junie Local runs inside the JetBrains IDE process and uses IntelliJ IDEA's code model to index the project, inspect symbols, and apply edits. The CLI runs in a terminal and communicates with the JVM-based coding agent, which connects to model providers using the user's configured API keys. Both surfaces expose the same agent loop of planning, editing, and verification, with approval gates before changes are applied. Rules and tool settings live in project or user configuration. JetBrains states that model benchmarking was run on SWE-Rebench and that the agent ranks among top performers, but no independent reproduction was fetched here.

## Getting Started

Install Junie CLI with the platform script and start it in a project directory:

```bash
curl -fsSL https://junie.jetbrains.com/install.sh | bash
junie
```

For IDE-local use, install Junie from the JetBrains Marketplace and select a BYOK model provider in the settings. Start with a small task and review every proposed edit.

## Use Cases

- Refactoring a Java or Kotlin service with the agent using the IDE's symbol model.
- Running a terminal coding agent from a JetBrains-based workflow without adding a second IDE.
- Using a team's existing Anthropic, OpenAI, or Google API keys instead of purchasing another bundled model quota.
- Asking the agent to explain or navigate a large multi-module project before making a change.

## Strengths

- IntelliJ platform integration gives the agent project indexing beyond plain text search.
- BYOK across 10+ models avoids forcing one model provider.
- The CLI and IDE surfaces cover both terminal and editor workflows.
- Free-to-start access with no credit card lowers the barrier to evaluating it.

## Limitations / When NOT to Use

Junie is closed source and proprietary; there is no self-hosted edition of the agent. The free start relies on bring-your-own-key model access, so provider accounts and billing are still required for cloud models. Junie Local is tied to JetBrains IDEs, and Rider and CLion users may need the CLI instead. The CLI is recent and its surface is still changing. JetBrains' SWE-Rebench ranking is a first-party claim without an independent reproduction in this entry, and pricing beyond free start and BYOK is not published on the fetched homepage.

## Integration Patterns

- Configure one model API key per environment and pin a default model per project.
- Use Junie Local for IDE refactors that benefit from inspections and symbol navigation.
- Keep rules in project configuration so the CLI and IDE surfaces follow the same conventions.
- Pair the agent with the repository's existing test and lint commands before committing changes.

## Resources

- [Junie homepage](https://junie.jetbrains.com/)
- [Junie documentation](https://junie.jetbrains.com/docs/)
- [Junie install and machine-readable index](https://junie.jetbrains.com/llms.txt)

## Buzz & Reception

JetBrains publishes the SWE-Rebench ranking and SOC 2 compliance on Junie's site; these are vendor claims. Independent review: [GearScored](https://gearscored.com/jetbrains-junie), which cites JetBrains sources for plans and features.
