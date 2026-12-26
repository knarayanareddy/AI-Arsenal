---
id: kang-2026-mid-harness
title: 'Mid-Harness: Scaling Actions Between Model and Harness for Terminal Agents'
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Kang, M.
  - Hachiuma, R.
  - Zhang, S.
  - Radhakrishnan, S.
  - et al.
arxiv_id: '2609.39982'
arxiv_url: https://arxiv.org/abs/2609.39982
pdf_url: https://arxiv.org/pdf/2609.39982
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Samples and verifies several candidate actions at the model-harness boundary before execution; a strong verifier raised TerminalBench-Lite Pass@1 from 50.00% to 68.03% with 8 sampled actions.
key_contribution: 'Shows that action-level test-time compute can improve terminal-agent reliability without changing the generator or harness: sample multiple candidate actions, verify them before execution, and optionally distill the stronger verifier into the smaller policy.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - tool-use
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Terminal agents fail when a model samples a plausible command that damages the environment, such as installing the wrong package or changing files needed for later steps. Mid-Harness attacks this at the boundary between the policy and the harness: it samples several candidate actions, verifies them, and forwards one for execution while leaving both the generator and the surrounding harness unchanged. The paper treats action selection, not just full-trajectory sampling, as a place to spend extra test-time compute.

## Why it's in the Arsenal

- It gives agent builders a concrete, implementable place to add test-time compute when tool actions have side effects and a wrong command is expensive to undo.
- The result separates the value of a strong verifier from the value of a stronger generator, which is the distinction teams need when deciding where to spend latency and tokens.

## Core Contribution

The central claim is that sampling candidate actions at a single decision point can raise trajectory success even when the underlying policy is fixed. The authors show that the benefit depends on verification quality: extra action samples under a weak verifier buy little, while a capable verifier can select useful alternatives already present in the sampler. They also evaluate pairwise verification when the same small model acts as verifier, and show that distilling the stronger verifier back into the policy improves the base agent without replacing the generator.

## Key Results

- On TerminalBench-Lite, the base agent reaches 50.00% Pass@1 with a TMAX-9B generator; adding a GPT-5.6 Sol verifier and 8 sampled actions raises it to 68.03% Pass@1.
- With TMAX-9B serving as its own verifier, pairwise verification performed best among the tested verification mechanisms, though gains were smaller than with the stronger verifier.
- Combining action scaling with trajectory scaling gave higher success at lower estimated token cost than generating more trajectories alone for TMAX-9B on TerminalBench-Lite.

## Methodology

At each step, the harness draws multiple candidate actions from the unchanged generator, scores or compares them with a verifier, and executes the selected action. The experiments vary verifier capability (a strong external model versus the same TMAX-9B model), verification mechanism (including pairwise comparison), number of sampled actions, and whether verifier outputs are distilled into the generator. The paper reports results on TerminalBench-Lite plus additional models, benchmarks and harnesses, and compares action scaling against trajectory scaling under an estimated token budget.

## Practical Applicability

If you operate a terminal or coding agent whose bad commands have durable side effects, this paper suggests adding a verifier before execution rather than only retrying after failure. Start with a cheap verifier or pairwise self-verification, measure Pass@1 and token cost per task, and move to a stronger verifier only when the task value justifies its extra latency. The distillation result is relevant when you have a strong offline judge and want to fold part of its selection behavior into a smaller local policy.

## Limitations & Critiques

The abstract shows that weak verifiers erase much of the benefit, so the approach shifts cost and reliability risk onto the verifier rather than eliminating it. Verification at every action also adds latency and token spend, and the headline result uses a strong external verifier on TerminalBench-Lite, a smaller slice of terminal work. The abstract does not report failure rates by task family or a deployment cost model; no official code link was present on the arXiv record checked on 2026-12-25, so independent replication is not yet documented.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-25. The arXiv record lists a project page but no code repository in the metadata; check the paper PDF before attempting to reproduce the verifier prompts, sampling counts and token-cost estimates.

## Relation to the Arsenal

This sits in `agents-and-reasoning/` alongside tool-use and long-horizon agent work, and is most useful next to entries on action reliability and evaluation of terminal agents. It is also relevant to the inference-and-efficiency material on spending test-time compute where verification is cheaper than a failed execution.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.39982)
- [arXiv](https://arxiv.org/abs/2609.39982) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2609.39982)
