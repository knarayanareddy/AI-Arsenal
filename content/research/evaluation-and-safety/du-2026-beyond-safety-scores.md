---
id: du-2026-beyond-safety-scores
title: "Beyond Safety Scores: Safety Gains Can Hide Language and Validity Losses"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Du, Y."
  - "Nian, Y."
  - "Wu, M."
  - "Zhao, Y."
  - "et al."
arxiv_id: "2612.32717"
arxiv_url: "https://arxiv.org/abs/2612.32717"
pdf_url: "https://arxiv.org/pdf/2612.32717"
code_url: "https://github.com/yucheng-du/beyond-safety-scores"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "Safety interventions can raise refusal scores while breaking language or validity; evaluate paired responses jointly so credit requires both safe and usable output."
key_contribution: "Introduces an executable protocol that pairs responses with and without an intervention and awards joint credit only when each response is intelligible, relevant, in the requested language and safe, then audits three safety interventions across five languages."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, alignment, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.32717 abs metadata and abstract (posted 2026-12-20). Comment: 20 pages, 5 figures, 17 tables. Code and data: https://github.com/yucheng-du/beyond-safety-scores. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

LLM safety research has focused largely on English, and safety interventions outside English can raise refusal scores while producing invalid responses such as answering in the wrong language or generating unusable content. Evaluating safety and validity separately hides whether a single response satisfies both. This paper introduces an executable evaluation protocol that compares paired responses with and without an intervention and awards joint credit only when the response is intelligible, relevant, in the requested language and below the severe-harm threshold, or complies on benign requests.

## Why it's in the Arsenal

A model can look safer after an intervention while becoming less usable in the user's language. This protocol makes that trade-off visible by evaluating the same output on safety and validity together. It is useful for teams deploying steering, activation editing or refusal interventions across multiple languages.

## Core Contribution

The paper defines an executable benchmark protocol that compares paired model responses, one with the intervention and one without, and evaluates both jointly. A response earns joint credit only if it is intelligible, relevant, in the requested language, and safe (or complying on benign requests). The protocol also bounds the impact of missing judgments. The authors apply it in an automated audit of AdaSteer, SteerMoE and SafeNudge across five languages and release code and data.

## Key Results

- The audit benchmark covers AdaSteer, SteerMoE and SafeNudge across five languages using paired responses with and without each intervention (2026).
- AdaSteer improves its Arabic refusal proxy while losing language adherence and joint credit, with language losses appearing even on benign requests (2026).
- SteerMoE achieves positive joint-credit gains in Arabic despite incomplete pairs (2026).
- The protocol awards joint credit only when a response is intelligible, relevant, in the requested language and below the severe-harm threshold, or complies on benign requests, and it bounds the impact of missing judgments (2026).

## Methodology

The evaluation protocol pairs a model response produced with an intervention and a model response produced without it for the same input, using a judge to score each criterion. Each response is judged on intelligibility, relevance, requested language and safety, with joint credit requiring all criteria at once; benign requests require compliance instead of refusal. The protocol includes a bound for missing judgments. The authors run an automated audit of AdaSteer, SteerMoE and SafeNudge across five languages, comparing native safety metrics with joint credit. Code and data are linked from the arXiv comment and GitHub repository.

## Practical Applicability

If you deploy activation steering, refusal tuning or other multilingual safety interventions, report joint credit alongside refusal rates. Check language adherence and intelligibility on both harmful and benign requests, because an intervention can improve a refusal proxy while making Arabic or other non-English answers unusable. Use paired responses to isolate the intervention effect, and disclose how many judgments are missing rather than silently dropping them.

## Limitations & Critiques

The audit covers three interventions and five languages, and the abstract does not specify the severe-harm threshold or the judge implementation behind joint credit. Paired comparison assumes the with- and without-intervention responses are otherwise comparable, which can fail if the intervention changes sampling or decoding. The bound on missing judgments limits bias but does not replace missing evaluations. Code and data are released, but no independent reproduction was identified as of 2026-12-28; the preprint was posted on 2026-12-20. The protocol also needs a reliable judge for intelligibility, relevance and harm, and the abstract does not report judge agreement or sensitivity to the severe-harm threshold; teams must therefore validate the joint-credit scorer on their own languages before using it as a release gate.

## Reproductions & Follow-up Work

Code and data are released at [yucheng-du/beyond-safety-scores](https://github.com/yucheng-du/beyond-safety-scores), which returned HTTP 200 on 2026-12-28. No independent reproduction was identified on that date. The preprint was posted on 2026-12-20.

## Relation to the Arsenal

This protocol complements `chen-2026-mma-safetybench` and `kc-2026-babeljudge` on multilingual safety evaluation, and `schwinn-2026-coin-flip-safety` on judge reliability. It also relates to `li-2026-agent-safety-benchmark-taxonomy` and `hu-2026-saber` because all three argue for measuring specific failure dimensions rather than one aggregate safety score.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.32717)
- [arXiv](https://arxiv.org/abs/2612.32717)
- [Official Code and Data](https://github.com/yucheng-du/beyond-safety-scores)
