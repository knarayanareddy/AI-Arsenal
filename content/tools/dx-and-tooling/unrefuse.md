---
id: unrefuse
name: unrefuse
type: tool
job:
  - orchestration
description: Plugin for Pi, Claude Code and OpenCode that detects refusals and reruns the turn on another provider or model
url: https://github.com/day50-dev/unrefuse
cost_model: self-hostable
pricing_detail: "Free to self-host under source-available MITNC-1.0; fallback inference is billed by the model provider you configure."
tags:
  - orchestration
  - routing
  - agents
  - new-arrival
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Free plugin under MITNC-1.0; no hosted service; you pay each provider directly for fallback calls."
self_hostable: true
open_source: false
source_url: https://github.com/day50-dev/unrefuse
docs_url: https://github.com/day50-dev/unrefuse#readme
github_url: https://github.com/day50-dev/unrefuse
alternatives: []
integrates_with:
  - claude-code
  - opencode
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Targets a real refusal-recovery gap with automatic fallback, but a non-OSI licence excluding Anthropic and provider-billing exposure make adoption deliberate."
status: active
phase: dx-and-tooling
audience:
  - prototype
best_when:
  - "Your coding agent refuses a benign request such as tokenizer research, and you want a one-step option to rerun the same turn on a different provider."
  - "You already use Pi, OpenCode 2.6 or later, or Claude Code and have provider keys or an OpenAI-compatible endpoint for fallback."
  - "You want to inspect the cost of a fallback before sending context to another company, because the plugin shows an estimate first and can ask for confirmation."
avoid_when:
  - "You need an OSI-approved open-source licence; MITNC-1.0 grants no rights to Anthropic and its affiliates and is not a standard open-source licence."
  - "Your request is something every provider bans, because sending it around a refusal can get provider accounts flagged and the README warns against that use."
  - "You need the fallback model to use tools or preserve the full agent loop; in Claude Code the other model answers without tools, and switching resends the context uncached."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: GitHub day50-dev/unrefuse (94 stars, TypeScript, created 2026-12-22), README and LICENSE (MITNC-1.0, excludes Anthropic/affiliates), Show HN 2026-12-22 (144 points). No hands-on run."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51001491
    date: "2026-12-22"
    description: "Show HN launch: 144 points and 12 top-level comments on 2026-12-22."
---

## Overview

unrefuse is a plugin for the Pi, OpenCode and Claude Code coding agents that watches for model refusals and offers to rerun the same turn on another model. It detects a refusal in two ways: a provider safety stop (Anthropic's refusal, OpenAI's content filter, or Gemini's safety signal) counts immediately, even mid-answer; otherwise a regular expression flags candidate replies and a cheap model checks the reply text. The user picks a fallback model, the refused response is dropped from context, and the turn is resent to the chosen provider. The repository was created on 2026-12-22 and launched on Hacker News the same day.

## Why It's in the Arsenal

Coding agents can refuse benign engineering requests because a provider safety classifier fires or a model over-refuses. Today the workaround is manual: copy the prompt, switch tools, paste it again and lose the thread. unrefuse automates that recovery while keeping the switch visible and reversible. It is also a useful example of a coding-agent extension that sits between the harness and multiple model providers. The reasons it is not a general default are important: the licence is source-available rather than OSI open source, the fallback sends the request to a different company, and the plugin cannot preserve every tool interaction when the second model answers without tools.

## Key Features

- Refusal detection for Pi, OpenCode (2.6+) and Claude Code, using provider safety stops first and a regex plus a cheap classifier for likely refusals.
- A model picker that offers the models already configured in the client, with an estimated cost of the uncached context resend before the user confirms.
- `/elsewhere` in Claude Code to send a turn to OpenRouter, DeepSeek, OpenAI or any OpenAI-compatible endpoint, and `/elsewhere openrouter/qwen/qwen3-coder` to choose a specific model.
- Autopilot mode: `UNREFUSE_AUTO=1`, or "Don't ask again" in the picker, retries down the model list until a model answers.
- Claude Code fallback chain: Anthropic already offers Opus 5.6 to 5.5 fallback; unrefuse steps in when both decline or refuse.
- Refused attempts are not retried on the same model, and the session stays on the new model after a successful switch.

## Architecture / How It Works

unrefuse hooks into the client's turn lifecycle. It watches the response stream for a provider safety stop, which is authoritative and ends the turn immediately, or runs a local regex over the reply. A cheap model reads only the reply when the regex flags a likely refusal, so the classifier does not see the whole conversation. Once the user chooses a fallback, the plugin removes the refused assistant message from the context, constructs a new request with the remaining history and sends it to the selected provider. For Claude Code, the fallback provider receives the prompt and context but answers without tools; for Pi and OpenCode, configured models are offered directly. The plugin needs provider credentials such as `OPENROUTER_API_KEY`, `DEEPSEEK_API_KEY`, `OPENAI_API_KEY`, or `UNREFUSE_BASE_URL` plus `UNREFUSE_MODEL` when using a custom endpoint.

## Getting Started

The README lists one install command per supported client:

```bash
# Pi
pi install git:github.com/day50-dev/unrefuse

# OpenCode 2.6+
opencode plugin add github:day50-dev/unrefuse

# Claude Code
claude plugin install unrefuse --marketplace day50-dev/unrefuse
```

For Claude Code, set the fallback provider key or endpoint, then use `/elsewhere` when a refusal appears. To let the plugin switch without asking, set `UNREFUSE_AUTO=1` or choose "Don't ask again". Configure a conservative list first: the README recommends using another provider only for over-refusals, not for requests that every provider bans.

## Use Cases

1. **Over-refusal recovery**: a coding agent refuses a security research or tokenizer task that is allowed by policy. The user reviews the estimated cost, selects another provider and reruns the turn without rebuilding the context by hand.
2. **Cross-provider comparison**: a team wants to see whether a task is refused by one model family but answered by another, and keeps the original turn on the new model for follow-up work.
3. **Claude Code fallback beyond the built-in chain**: Anthropic's own Opus fallback is declined or refused, so unrefuse sends the request to an OpenAI-compatible endpoint configured by the user.
4. **Autopilot in a supervised session**: a developer working in a sandbox enables `UNREFUSE_AUTO=1` for a batch of low-risk prompts and reviews which provider answered each turn.

## Strengths

- The detection hierarchy is pragmatic: authoritative provider stop signals end the turn immediately, and a cheap classifier only sees the reply when a regex flags it, avoiding a full-context model call on every turn.
- The cost and consent surface is explicit. The picker shows the uncached resend estimate before the user switches, and autopilot is opt-in.
- The plugin works with three different clients and keeps the chosen model for subsequent turns, so a fallback does not force a second switch on the next message.
- The README states its limits in plain terms, including that the fallback request goes to another company and that over-refusal is the intended use.

## Limitations / When NOT to Use

- The licence is not OSI open source. `LICENSE` names MITNC-1.0 and adds a "NO CLAUDE" exclusion: it grants no rights to Anthropic, its affiliates or listed automated systems, and the exclusion must flow through redistributions and derivatives. Organisations with a standard-licence policy should review it before installing.
- A switch in Claude Code drops tool use. The replacement model receives the conversation but answers without tools, so a refusal in the middle of a tool-heavy session cannot continue exactly where it stopped. In Pi and OpenCode, the fallback choices are the models already configured there.
- The request leaves the original provider and goes to a different company, which can trigger account enforcement when the content is banned everywhere. The README explicitly treats this as over-refusal recovery, not a way around universal policy.
- A reroute is a new uncached request. Long sessions incur a meaningful resend cost, which is why the picker shows an estimate before switching; autopilot removes that pause and should be limited to supervised, low-risk work.
- The repository is new (created 2026-12-22) and showed 94 stars and a last push on 2026-12-23 when checked on 2026-12-28. There are three supported clients, no hosted service and no independent benchmark; client updates could break the plugin hooks.

## Integration Patterns

- **Manual fallback in Claude Code**: keep the default Claude flow, install the plugin, and use `/elsewhere` only after seeing a refusal. This preserves the normal provider path and keeps the switch a deliberate action.
- **Provider chain**: configure OpenRouter, DeepSeek and OpenAI keys so the picker can offer several destinations; in autopilot, order the list from preferred to last resort and check the configured models.
- **Coding-agent harness control**: pair unrefuse with a step budget and approval policy in the client. The plugin does not decide whether a request is safe; it only reroutes after a refusal, so tool permissions and sandboxing must already be in place.
- **Boundary**: this is a client-side refusal-recovery plugin, not a router or observability tool. Compare it with a gateway such as LiteLLM or a multi-provider coding harness when the requirement is central routing and logging rather than a per-turn retry prompt.

## Resources

- [GitHub repository](https://github.com/day50-dev/unrefuse)
- [README](https://github.com/day50-dev/unrefuse#readme)
- [Licence text (MITNC-1.0)](https://github.com/day50-dev/unrefuse/blob/main/LICENSE)
- [Show HN thread, 2026-12-22](https://news.ycombinator.com/item?id=51001491)
- [Contributing guide](https://github.com/day50-dev/unrefuse/blob/main/CONTRIBUTING.md)

## Buzz & Reception

unrefuse launched on Hacker News as "Show HN: Pi, Claude Code and OpenCode plugin that switches when you hit refusals" on 2026-12-22 and had 144 points and 12 top-level comments when checked on 2026-12-28. The GitHub repository was created the same day and had 94 stars and a last push on 2026-12-23. No independent benchmark or hands-on review was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
