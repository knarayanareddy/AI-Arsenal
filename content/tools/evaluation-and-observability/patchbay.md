---
id: patchbay
name: Patchbay
type: tool
job:
  - tracing
  - monitoring
description: Local dashboard that maps Claude Code, Codex and OpenCode sessions, subagents, tool calls and waits in real time
url: https://github.com/ktataa/patchbay
cost_model: open-source
pricing_detail: "Free MIT local dashboard; no hosted tier or account; reads local agent transcripts and the local OpenCode service."
tags:
  - observability
  - agents
  - tracing
  - local
  - new-arrival
maturity: beta
stack:
  - polyglot
free_tier: true
free_tier_limits: "Free MIT self-hosted local process; Node.js 20+; no hosted plan or account."
self_hostable: true
open_source: true
source_url: https://github.com/ktataa/patchbay
docs_url: https://github.com/ktataa/patchbay#readme
github_url: https://github.com/ktataa/patchbay
alternatives:
  - conan
integrates_with:
  - claude-code
  - openai-codex-cli
  - opencode
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Useful local view of parallel coding agents with no telemetry upload, but it is young, read-only and limited to three agent clients on one machine."
status: active
phase: evaluation-and-observability
audience:
  - prototype
best_when:
  - "You run several Claude Code, Codex or OpenCode sessions on one computer and need to see which agent is working, waiting for approval or stuck."
  - "You want a live graph of subagents and tool calls from local transcripts without sending telemetry to a hosted observability backend."
  - "You need to find work that agents repeat from one session to the next or replay a prompt as an animation for a review."
avoid_when:
  - "You need fleet-wide observability across many machines or users; Patchbay reads local sessions on the same computer and has no hosted aggregation."
  - "You want to start, stop or control agents from a dashboard; Patchbay is read-only apart from bringing a Claude Code terminal forward on macOS."
  - "You need long-term retention, alerting or SLOs, because this is a local inspection view for active sessions rather than a production monitoring system."
version_tracked: "0.1.0"
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: GitHub ktataa/patchbay (177 stars, MIT, created 2026-12-17, pushed 2026-12-24), README/package.json, Show HN 2026-12-19 (29 points). Node.js 20+, JavaScript/CSS/HTML, local-only; no hands-on run."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=50964416
    date: "2026-12-19"
    description: "Show HN launch: 29 points and 8 top-level comments on 2026-12-19."
---

## Overview

Patchbay is a local web dashboard that shows what Claude Code, Codex and OpenCode agents are doing on one computer. It reads the agents' local transcripts and renders every session, the helpers or subagents a session started, the tools and commands each agent is running, and what an agent is waiting for. A session view is a left-to-right graph from the user prompt to the lead agent and its helpers; tool nodes show terminal, file reads and edits, search, web, to-do lists, MCP servers and skills. Patchbay does not start, stop or change an agent. It is a read-only window onto local activity, launched on Hacker News on 2026-12-19 and created on GitHub two days earlier.

## Why It's in the Arsenal

Parallel coding agents create a new observability problem close to the developer: which of my five terminals is waiting for a permission prompt, which subagent is still running, and which agent is repeating a search another session already did? Hosted tracing tools can answer that only if the coding-agent sessions are instrumented and exported. Patchbay takes a narrower, local-first path: read the transcripts that Claude Code and Codex already write, and use the OpenCode CLI to read its local service. The value is immediate visibility with no telemetry upload. The limits are equally clear: it is read-only, limited to three clients, and scoped to one machine.

## Key Features

- Session sidebar grouped by project folder for sessions from the last 24 hours, with state lights for working, finished, needs you, stopped or quiet.
- Session graph that shows the lead agent, its helpers and their helpers, with each handoff labelled and each card showing what that agent is doing now.
- Tool and process nodes: terminal commands, file reads and edits, code search, web, to-do lists, one node per MCP server and one per skill; background commands that run five seconds or longer get their own node.
- Live state from Claude Code's own running-session list, read every two seconds, and a "need you" button that jumps to sessions waiting on a question, plan or permission prompt.
- Prompt replay as an animation and a view that finds work repeated from one session to the next.
- Local-only operation with no npm dependencies and no account; the only action is bringing a Claude Code terminal forward on macOS.

## Architecture / How It Works

Patchbay is a Node.js application: `npm start` runs `server.js`, and the package has no runtime dependencies. It reads local Claude Code and Codex transcript formats from the machine and uses the OpenCode CLI to query sessions from the local OpenCode service; for OpenCode V2 it checks the local status address every 15 seconds while disconnected. The browser UI at `localhost:4317` renders sessions and a graph from that local data. Claude Code's own live-session file is read every two seconds so a session blocked at a permission prompt appears as "needs you". Nothing is uploaded to a backend, and Patchbay does not write to or control the agents. That keeps the trust boundary simple: whatever can read the local transcripts can see the same data, so the browser port and local file permissions are part of the security model.

## Getting Started

The README gives a zero-install path from GitHub:

```bash
npx github:ktataa/patchbay
# then open http://localhost:4317
```

Or clone and run with Node.js 20 or later:

```bash
git clone https://github.com/ktataa/patchbay.git
cd patchbay
npm start
```

You need Claude Code, Codex or OpenCode sessions on the same computer. For OpenCode V2, keep the `opencode` CLI on your PATH and the local service running. Open the dashboard in a browser on the same machine; Patchbay is not designed to be exposed on a network interface for remote users.

## Use Cases

1. **Multi-agent supervision**: a developer has several Claude Code sessions running in different project folders. The sidebar shows which one needs a permission decision and pins waiting sessions to the top.
2. **Subagent debugging**: a lead agent spawns helpers and one helper starts its own subagent. The graph shows each handoff and which tool call is in flight, so a stalled branch is visible without reading raw transcripts.
3. **Wait-time diagnosis**: long-running background tests or shell commands get their own node and a "waiting for it" line, showing whether the agent is blocked on a process or on a permission prompt.
4. **Repeated-work review**: the replay and repeated-work view show prompts and steps that recur across sessions, which helps a developer adjust instructions or tooling for the next session.

## Strengths

- The graph is built around agent hierarchy and handoffs, not a flat log stream, so subagents and parallel work are visible at a glance.
- Local-only operation avoids a hosted backend and account, which is useful for codebases whose transcripts cannot leave the machine.
- Session states and the "need you" shortcut target the real bottleneck in parallel coding-agent work: an agent waiting at a permission or plan prompt.
- No runtime dependencies and a Node 20+ requirement make the install small, and the project is MIT-licensed.

## Limitations / When NOT to Use

- Patchbay is read-only and local. It reads transcripts from Claude Code, Codex and OpenCode on the same computer; it cannot see agents on other machines, cloud runners or CI jobs, and it does not start, stop or change an agent.
- The project is early: the repository was created on 2026-12-17, the package version is 0.1.0, and it had 177 stars and a last push on 2026-12-24 when checked on 2026-12-28. Expect changes to transcript parsing as the supported clients update their formats.
- Transcript coverage is a dependency, not a guarantee. Claude Code and Codex formats can change, and OpenCode support depends on its local service and CLI. A new agent client needs a new reader.
- The local dashboard exposes sensitive prompt and tool output over a local HTTP port. Keep it bound to localhost, do not expose the port to a shared network, and remember that any local process that can read the transcripts already has the same data.
- This is not a production observability platform. There is no multi-user access control, alerting, retention policy or long-term analytics; for fleet monitoring, pair agent instrumentation with an OpenTelemetry backend instead.

## Integration Patterns

- **Developer workstation**: run Patchbay beside Claude Code, Codex and OpenCode sessions, and use the "need you" counter in the browser tab title to notice blocked sessions while working in another window.
- **Local security boundary**: run the server on localhost only and treat port 4317 as sensitive. If the machine is shared, restrict who can run processes and read agent transcripts; Patchbay adds no authentication of its own.
- **Review and handoff**: use the prompt replay and repeated-work view before handing a task to another developer, so they see what was tried and which commands are still running.
- **Comparison**: Conan is a native macOS HUD that surfaces Claude Code prompts, tool calls, skills and token use; Patchbay runs in a browser, covers Claude Code, Codex and OpenCode, and adds a session hierarchy graph. Neither replaces an OpenTelemetry-based production backend.

## Resources

- [GitHub repository](https://github.com/ktataa/patchbay)
- [README](https://github.com/ktataa/patchbay#readme)
- [MIT licence](https://github.com/ktataa/patchbay/blob/main/LICENSE)
- [Show HN thread, 2026-12-19](https://news.ycombinator.com/item?id=50964416)
- [Package manifest](https://github.com/ktataa/patchbay/blob/main/package.json)

## Buzz & Reception

Patchbay launched on Hacker News as "Show HN: A live map of what your agents are doing" on 2026-12-19 and had 29 points and eight top-level comments when checked on 2026-12-28. The GitHub repository was created on 2026-12-17 and had 177 stars and a last push on 2026-12-24. No independent review or hands-on test was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
