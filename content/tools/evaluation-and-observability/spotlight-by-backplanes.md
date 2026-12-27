---
id: spotlight-by-backplanes
name: Spotlight by Backplanes
type: tool
job:
  - tracing
  - monitoring
description: "Session reports for Claude Code and Codex that show what the coding agent built, what to fix, and where tokens went"
url: https://backplanes.com/
cost_model: freemium
pricing_detail: Free for individuals and teams; organization pricing on request
tags:
  - tracing
  - monitoring
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: Free for individuals and teams; no credit card required; org-wide attribution and controls are paid
self_hostable: false
open_source: false
source_url: null
docs_url: https://backplanes.com/features/session-reports
github_url: null
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: evaluation-and-observability
audience:
  - production
best_when:
  - You need to understand and track AI agent sessions in production with dedicated observability tooling
  - You're debugging multi-step agent runs and need session-level visibility rather than just request-level logs
avoid_when:
  - You need an open-source or self-hostable observability stack
  - You already have a tracing platform (LangSmith/Langfuse/Phoenix) that covers your agent's framework
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: Spotlight by Backplanes verified at backplanes.com (session reports for Claude Code and Codex; free for individuals and teams; org pricing on request); backplanes.ai is not the site. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Agent-observability niche; compare with Langfuse and Phoenix
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a tracing tool
---

## Overview

A hosted reporting tool from Backplanes that reads Claude Code and Codex session transcripts and turns each session into a short report: what got built, which files and services were touched, flagged issues such as exposed credentials, and what to change next run. Session data is processed in Backplanes' backend, and there is no public API for exporting or querying the reports.

## Why It's in the Arsenal

The case for Spotlight by Backplanes rests on its documentation and observed adoption rather than a controlled comparison here; the sections below state what it claims and what depending on it would commit you to.

## Key Features

- Per-session reports covering work done, security flags and token habits
- Reads Claude Code and Codex sessions; one-line CLI install
- Free for individuals and teams; org-wide attribution and controls are paid

## Architecture / How It Works

The Spotlight CLI captures each coding-agent session as it finishes and sends it to Backplanes' backend, which analyses the transcript and returns a report; the report arrives about two minutes after the first session ends.

Because analysis happens after the session ends, the report is retrospective: it reviews commands, edits, external domains reached and flagged secrets rather than streaming live. Session data leaves the local machine for Backplanes' backend; the CLI supports macOS, Linux and WSL 2.

## Getting Started

```bash
# Install the CLI, then authenticate in the browser:
# curl -fsSL https://backplanes.com/spotlight/install.sh | sh
```

## Use Cases

1. **Where it sits**: on the tracing, monitoring leg, which means the decisions that matter are timeout, retry and degraded-mode behaviour, plus an interface boundary so Spotlight by Backplanes can be swapped without touching callers.
2. **Knowing when it has failed you**: the failure mode to test for is degraded rather than absent, since Spotlight by Backplanes is most likely to be slow or rate-limited in production rather than simply gone.
3. **Deciding at all**: nothing is catalogued against Spotlight by Backplanes here, so the honest first step is confirming the tracing, monitoring job needs a dedicated tool rather than the simpler approach you already have.

## Strengths

- Reports are generated from the real session transcript, so they flag what the agent actually did — files touched, commands run and exposed credentials — rather than what a prompt claimed.
- No direct sibling is catalogued for Spotlight by Backplanes in this phase, so it is the reference point for the job here; treat the absence as a gap in the catalog rather than as evidence that nothing else fits.
- The CLI install is one line and the first report needs no configuration beyond browser login.
- Marked beta, so Spotlight by Backplanes's interface may still move; pin the version you build against rather than tracking latest.

## Limitations / When NOT to Use

- There is no self-hosted path; sessions are analysed in Backplanes' hosted backend.
- Only Claude Code and Codex sessions are supported; other agents and tools are not observed.
- Reports arrive after a session finishes, so this is review tooling rather than a live debugging HUD.
- Session transcripts leave your machine for Backplanes' backend; check the trust page before using it on sensitive repositories.
- Spotlight by Backplanes is beta, so interface churn is expected; read the changelog before an upgrade rather than after one breaks you.

## Integration Patterns

- *Wiring*: run the Spotlight CLI on the machine where Claude Code or Codex runs; it captures finished sessions automatically and needs no instrumentation in your codebase.
- *Alternatives*: no direct sibling is catalogued in this phase yet, which makes this entry the reference point for the job. Treat that as a gap to check rather than as evidence of uniqueness: the honest comparison is against whatever your team already runs for this job.
- *Deployment and cost*: The core product is free for individuals and teams; pay only if you need org-wide attribution or controls.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Spotlight by Backplanes](https://backplanes.com/)
- [Session reports](https://backplanes.com/features/session-reports)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer_
