---
id: orkas
name: Orkas
type: tool
job: [orchestration]
description: MIT-licensed desktop app where a Commander coordinates 16 built-in specialists plus Claude Code and Codex around projects, to-dos and scheduled automations
url: "https://orkas.ai"
cost_model: open-source
pricing_detail: Free desktop app for macOS and Windows with starter credits for the built-in Orkas model; bring your own keys (Claude, OpenAI, Gemini, DeepSeek, Kimi, GLM, Qwen, MiniMax, Doubao) or a local OpenAI-compatible endpoint
tags: [agents, orchestration, local, tool-use]
maturity: beta
stack: [typescript]
free_tier: true
free_tier_limits: The app is free and open source; starter credits cover the built-in Orkas model, after which model usage is either your own provider keys or paid credits
self_hostable: true
open_source: true
source_url: "https://github.com/Orkas-AI/Orkas"
docs_url: "https://github.com/Orkas-AI/Orkas#readme"
github_url: "https://github.com/Orkas-AI/Orkas"
alternatives: [anything-llm-tool, autogpt-tool, agno]
integrates_with: [claude-code]
added_date: "2026-12-13"
last_reviewed: "2026-12-13"
added_by: maintainer
reviewed_by: ai-assisted
phase: orchestration
audience: [prototype, production]
best_when:
  - You want one desktop app to run a project with several kinds of agent work — research, content, documents, light code — coordinated as to-dos rather than as separate chat windows, because the Commander splits the goal and hands parts to specialists
  - You already use Claude Code or Codex and want them working inside a shared project with memory, files and a visible task list instead of in a separate terminal session
  - You need routine work to repeat on a schedule — hourly, daily, weekly or monthly automations — and prefer a packaged desktop app over assembling a scheduler and an agent framework yourself
avoid_when:
  - You need headless or server-side execution — Orkas is a desktop app for macOS and Windows, so CI pipelines and unattended cloud jobs are out of scope
  - You cannot accept agents acting with auto-advance without per-step approval, because the team takes the next to-do by itself and review happens after the work lands
  - You require independent production evidence for multi-agent coordination — this entry comes from a vendor submission and the coordination claims have not been reproduced outside the project
version_tracked: null
enrichment_status: draft
enrichment_notes: "Vendor submission (issue #143) verified independently via GitHub API on 2026-12-13: Orkas-AI/Orkas, MIT, 7,432 stars, last push 2026-12-12, not archived; agent roster, provider list and scheduling features taken from the README. No hands-on run of the app; coordination quality and auto-advance behaviour are unverified."
verdict: solid-choice
verdict_rationale: A real, actively shipped open-source desktop product that packages multi-agent project work — but young, desktop-only, and backed only by vendor-supplied claims so far
status: active
---

## Overview

Orkas is a local-first desktop application for macOS and Windows in which a Commander agent turns a stated goal into to-dos and distributes them across 16 built-in specialist agents — research, SEO, content, slides, UI, office documents, e-commerce analysis and media production — plus external coding agents the user already runs: Claude Code, Codex, OpenCode, OpenClaw and Hermes-Agent. A project object holds the goal, rules, memory and files, so conversations resume with context intact; to-dos track who owns what; auto-advance lets the team take the next task without a prompt; and scheduled automations repeat routine work hourly, daily, weekly or monthly. Data stays on the machine unless the user chooses to sync or share it. The app is MIT-licensed, ships with starter credits for a built-in model, and accepts provider keys or a local OpenAI-compatible endpoint.

## Why It's in the Arsenal

The orchestration layer of this catalogue is mostly frameworks — LangGraph, Agno, ADK — where the reader supplies the orchestration. Orkas answers a different question: how does a non-engineer run several agents against one project without wiring anything. It earns the entry as the packaged end of that spectrum, next to AnythingLLM's single-purpose document workspace and AutoGPT's autonomous single-agent loop: those give you one app with one job, while Orkas gives you a task board where a coding agent and a research agent work the same files under one Commander. Against `agno`, the split is build versus buy — Agno is a library for teams writing their own orchestration, Orkas is a product that already has one. The tradeoff is the usual one for packaged multi-agent apps: you get coordination out of the box and give up the control you would have had writing it yourself.

## Key Features

- Commander plans a goal into to-dos and assigns them to specialists; external agents (Claude Code, Codex, OpenCode, OpenClaw, Hermes) join the same task alongside the built-ins.
- Sixteen built-in agents cover research and analysis (DeepResearcher, SeoGeoAgent, StockAnalyser), content and media (ContentWriter, PptMaker, ImageStudio, VideoStudio, VoiceStudio), build and office work (UIDesigner, ProductDeveloper, OfficeWorker) and five e-commerce roles.
- Projects persist goal, rules, memory and files across conversations; to-dos, auto-advance and hourly-to-monthly scheduled automations keep the work moving without a new prompt each time.
- Model choice is open: starter credits for the built-in Orkas model, or keys for Claude, OpenAI, Gemini, DeepSeek, Kimi, GLM, Qwen, MiniMax, Doubao, or any local OpenAI-compatible endpoint.
- An agent marketplace offers 30+ community agents, and the Commander can build a custom agent from a described role.

## Architecture / How It Works

Orkas is a desktop application that runs locally: the Commander reads the project's goal and rules, decomposes the work into to-dos, and dispatches each to a specialist agent — either one of the 16 built-ins or an external coding agent invoked through its own integration. Each specialist carries its own skills, memory and tools, and all of them read and write the same project files, which is how a report, a deck and a launch video end up produced from one market-research pass rather than three separate chats. Execution of model calls goes to whichever provider the user configured — the built-in model via starter credits or a user-supplied key or local endpoint — and project state stays on disk unless sync is enabled. Scheduled automations are handled by the app's own scheduler, which re-runs a to-do on the chosen cadence. Companion repositories (for example Orkas-VideoStudio) ship the heavier media agents as separate projects the main app can call.

## Getting Started

Download the packaged app for macOS or Windows from the project's download page, then open a project and give the Commander a goal:

```text
Research the three main open-source agent frameworks, compare their
maintenance status, and turn the result into a one-page brief.
```

The Commander converts that into to-dos and starts assigning them; built-in agents work immediately on starter credits. To use an existing coding agent, install it as usual and connect it from the app's agent settings — Claude Code, Codex, OpenCode, OpenClaw and Hermes are the supported ones. Source builds are available from the repository for readers who want to inspect the code first; the licence is MIT.

## Use Cases

1. **Ongoing business work with a paper trail**: a project holds the brief, the rules and the files, so a weekly report or a market-analysis pass resumes where the last one stopped instead of being re-prompted from scratch.
2. **Mixed deliverables from one input**: market research that must arrive as a written report, a slide deck and a short launch video is exactly the multi-agent split the Commander is built to orchestrate.
3. **Coding agent inside a managed project**: Claude Code or Codex works on ProductDeveloper to-dos with the project's memory and rules applied, rather than as an unrelated terminal session.
4. **Scheduled monitoring and reporting**: hourly, daily, weekly or monthly automations re-run a defined to-do — a stock screen, an SEO audit — and leave the output in the project.

## Strengths

- The project object — goal, rules, memory, files — is the coordination primitive, and it is what lets several agents produce one coherent deliverable instead of parallel chats.
- External coding agents are first-class participants, so the app complements a Claude Code or Codex workflow rather than competing with it.
- Provider choice is genuinely open, from built-in credits to a local OpenAI-compatible endpoint, which keeps the app usable offline or under a data-residency constraint.
- The licence is MIT and the code is on GitHub: 7,432 stars and a last push on 2026-12-12, with 17 language READMEs indicating an international user base rather than a demo repository.

## Limitations / When NOT to Use

- **Domain accuracy still needs a human.** StockAnalyser produces factor screens and backtests, OfficeWorker produces spreadsheets, and none of the specialists attach a caveat: financial, legal or medical output has to be checked by someone qualified before it leaves the building.
- **Marketplace agents are a trust boundary.** Community agents from the 30-plus marketplace run with tools and project access, and the documentation does not describe a permission model that sandboxes what they can reach — treat installing one like installing software.
- **Human collaboration is shallow.** The packaged app lets teammates share a task thread, but there is no documented server, role model or permission system behind it, so a team coordinating on one project still shares a machine or relies on the sync feature's guarantees.
- **Project state has no documented interchange format.** Goal, rules, memory and files live in the app's local store; moving that context to another tool means exporting by hand, which sets the real cost of switching later.
- **Rapid development cuts both ways.** The repository pushed code as recently as 2026-12-12; on a young desktop product that cadence means upgrade churn is likely, so pin a release before wiring the app into anything automated.

## Integration Patterns

- **Existing coding agents**: Claude Code is wired in directly (Codex, OpenCode, OpenClaw and Hermes likewise), so the Commander can delegate implementation to-dos to the agent the user already trusts with a repository.
- **Bring your own model endpoint**: any OpenAI-compatible local server — llama.cpp, vLLM, Ollama — can serve the app's model calls when traffic must not leave the machine.
- **Marketplace agents**: community agents installed from the marketplace extend the roster without a code change; the Commander can also generate a custom agent from a described role.
- **Companion media repos**: heavier agents such as VideoStudio live in their own repositories and are invoked by the main app, which keeps the core download small.

## Resources

- [Website and downloads](https://orkas.ai)
- [Source repository](https://github.com/Orkas-AI/Orkas)
- [Agent marketplace](https://orkas.ai/views/marketplace/gs/agents/?source=gh-orkas)
- [Companion VideoStudio repository](https://github.com/Orkas-AI/Orkas-VideoStudio)

## Buzz & Reception

The repository has grown to 7,432 stars with releases shipped and a last push on 2026-12-12, and the README is published in 17 languages, which is more translation effort than a placeholder project carries. The submission in issue #143 came from someone proposing the tool on behalf of Orkas with AI assistance, so the reception signal here is the project's own growth rather than independent reviews: no third-party production write-ups were found during this entry's review pass, which is why the entry is marked draft and the coordination claims are stated as the project's own.
