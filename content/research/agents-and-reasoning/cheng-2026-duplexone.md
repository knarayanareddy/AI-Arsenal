---
id: "cheng-2026-duplexone"
title: "DuplexOne: Real-Time Tool and Computer Use with a Single Full-Duplex Policy"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Cheng, Y."
  - "Song, X."
  - "Yang, Z."
  - "Yang, K."
  - "et al."
arxiv_id: "2612.40869"
arxiv_url: "https://arxiv.org/abs/2612.40869"
pdf_url: "https://arxiv.org/pdf/2612.40869"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "DuplexOne is a 9.5B full-duplex multimodal policy that listens, speaks, calls tools, and controls a live desktop on one timeline; online RL on Ubuntu desktops keeps 96.7% of success under interruptions."
key_contribution: "Unifies spoken tool calling and live GUI control in a single full-duplex model trained by reasoning-augmented agentic SFT, full-duplex SFT, and closed-loop online RL on live Ubuntu desktops, with a new 834-episode benchmark."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "multimodal", "voice", "tool-use", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40869 abs page (HTTP 200) and arXiv API; posted 2026-12-24. No code or model-weight URL on abs page. Results are author-run on three named benchmarks. Abstract-level review; no reproduction attempted."
---

## Overview

DuplexOne is a 9.5B full-duplex multimodal model that combines continuous speech, live screen observations, tool invocation, and desktop GUI control on one real-time timeline. The paper starts from two limitations: full-duplex speech models can listen and interrupt but do not call tools or operate a desktop, while tool and GUI agents are turn-based and struggle when a user pauses or redirects them mid-action. DuplexOne is trained in three phases and evaluated on spoken tool calling, overlap discrimination, and a new live-Ubuntu benchmark with interruptions.

## Why it's in the Arsenal

- It treats real-time voice interaction and computer use as one policy problem rather than a cascade of speech, planning, and GUI components.
- The training recipe separates capability acquisition, turn-taking, and closed-loop desktop execution, which gives agent builders a concrete decomposition to compare with cascade architectures.
- It introduces DuplexCUA-Ubuntu, an 834-episode bilingual benchmark for collaborative agency under hesitations, mid-task interruptions, and background speech.

## Core Contribution

The contribution is an integrated model and training pipeline for full-duplex agents that act. DuplexOne uses a shared real-time timeline for incoming speech, screen frames, spoken output, tool calls, and GUI actions. Training has three stages: reasoning-augmented agentic supervised fine-tuning for tool calling and computer use; full-duplex supervised fine-tuning for turn-taking and interruption handling; and closed-loop online reinforcement learning on live Ubuntu desktops using environment feedback. Alongside the model, the authors release the design of DuplexCUA-Ubuntu, a bilingual benchmark of 834 episodes that tests collaborative desktop agency under realistic interruptions.

## Key Results

On Full-Duplex-Bench v3 for spoken tool calling, DuplexOne RL reaches 55% Pass@1 and 94.8% Tool F1, close to DuplexOne SFT at 56% Pass@1 and 96.0% Tool F1, and the RL model surpasses all released open-weight baselines on that benchmark. On Full-Duplex-Bench v1.5 overlap discrimination, it ranks first among released open-weight models with 82.00% overall, above GPT-Live-1 and Gemini 4 Live. On DuplexCUA-Ubuntu it achieves 56.1% overall success and 55.7% across full-duplex interactions, which the authors report as 96.7% retention, with 2.3-3.9x lower completion latency than 12B-19B cascade and foreground-background baselines.

## Methodology

The model is trained in three phases. First, reasoning-augmented agentic SFT teaches tool calling and computer use. Second, full-duplex SFT teaches real-time turn-taking, listening, speaking, and interruption handling. Third, closed-loop online RL runs on live Ubuntu desktops so the policy learns multi-step execution and real-time decisions from environment feedback. Evaluation uses Full-Duplex-Bench v3, v1.5, and v1, plus the new DuplexCUA-Ubuntu benchmark of 834 bilingual episodes. The abstract does not state the vision encoder, speech tokenizer, or RL algorithm, so implementation details require the full paper.

## Practical Applicability

For teams building voice interfaces that also operate software, the design lesson is to evaluate interruption handling and task success together, because a model that pauses well can still fail to finish the desktop task. DuplexOne argues for training on a shared timeline rather than bolting a tool call onto a speech model. The live-Ubuntu benchmark is a useful checklist for test design: hesitations, mid-task corrections, and background speech. Adopting the approach requires substantial real-time data and online RL infrastructure, plus a safety review for GUI actions that can alter user state.

## Limitations & Critiques

The abstract does not link code or model weights, so DuplexOne cannot be reproduced from the arXiv record alone, and the claim about open-weight baselines does not establish that DuplexOne itself is publicly downloadable. Evaluation is concentrated on Ubuntu desktop tasks, spoken tool calling, and overlap discrimination; other operating systems, headless services, and safety-critical GUI actions are not covered. The authors report their own benchmark for real-time computer use, and the abstract gives aggregate success and retention without per-category breakdowns. No human evaluation of naturalness or error recovery is reported in the abstract, and latency comparisons are against 12B-19B cascade baselines rather than every possible architecture. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No code or weights URL was linked on the arXiv abs page checked on 2026-12-28. No independent reproduction or third-party evaluation was identified as of that date.

## Relation to the Arsenal

DuplexOne belongs with multimodal and tool-use agents in agents-and-reasoning. It shares the live-desktop setting with KVM-based lab agents, but where those agents run as external computer-use controllers, DuplexOne trains one full-duplex policy for speech, tools, and GUI control. It also contrasts with turn-based tool agents such as TRIPWIRE, which focus on when to execute an action rather than on real-time interruption.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40869)
- [arXiv](https://arxiv.org/abs/2612.40869) — record and abstract checked 2026-12-28
