---
id: thakur-2026-shared-judge-divergence
title: "Agreement Is Not Alignment: Measuring Shared Divergence in LLM Judge Panels"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Thakur, A. S."
  - "Vedula, R."
arxiv_id: "2612.36354"
arxiv_url: "https://arxiv.org/abs/2612.36354"
pdf_url: "https://arxiv.org/pdf/2612.36354"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Judge panels agree with each other more than with humans, and agreement alone cannot separate noisy human labels from shared judge bias; a divergence measure finds 19-48% unexplained shared variation on five of seven benchmarks."
key_contribution: "Adapts Spearman's correction for attenuation into the Shared Judge Divergence Percentage and shows across seven benchmarks that six judges share variation not explained by human preference, while five common mitigation strategies do not consistently reduce that divergence."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, alignment]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.36354 abs metadata and abstract (posted 2026-12-22). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Panels of LLM judges increasingly evaluate model outputs, and high agreement among judges is often read as evidence that they track human judgment. Across seven benchmarks spanning chatbot preferences, summarization and machine translation, this paper finds that six judges agree with one another more than with humans. Because agreement alone cannot distinguish noisy human ratings from shared judge bias, the authors adapt Spearman's correction for attenuation into the Shared Judge Divergence Percentage (SDP) to estimate how much of the variation shared by judges is unexplained by human preference.

## Why it's in the Arsenal

Teams use inter-judge agreement as a cheap proxy for judge quality and often choose the panel that agrees most. This paper shows that agreement can increase while shared divergence from humans remains or grows. It gives evaluators a second metric that separates shared judge bias from human rating noise, assuming human raters have no systematic bias.

## Core Contribution

The paper adapts Spearman's correction for attenuation, previously used to compare two groups of human raters, to LLM judge panels. SDP estimates how much of the variation shared by judges is not explained by human preference after removing independent noise among human raters. The authors evaluate six judges on seven benchmarks, test five common mitigation strategies intended to improve alignment with humans, and check whether those strategies reduce shared judge divergence rather than only raising human agreement.

## Key Results

- Across seven benchmarks spanning chatbot preferences, summarization and machine translation, six LLM judges agree more with one another than with humans (2026).
- On five of the seven benchmarks, the Shared Judge Divergence Percentage finds that 19% to 48% of the variation shared by judges is not explained by human preference, under the assumption that human raters share no systematic bias (2026).
- None of the five tested mitigation strategies consistently reduces shared judge divergence across tasks; some increase it, and others improve agreement with humans without materially reducing it (2026).
- The authors conclude that evaluations should report both human agreement and shared judge divergence, because better human agreement does not necessarily mean less shared judge divergence (2026).

## Methodology

The authors compare six LLM judges with human ratings on seven benchmarks covering chatbot preferences, summarization and machine translation. They compute pairwise judge agreement and adapt Spearman's correction for attenuation to estimate SDP, which removes independent human rating noise and estimates the share of shared judge variation unexplained by human preference. They then test five mitigation strategies intended to improve alignment with humans and measure their effects on both human agreement and SDP.

## Practical Applicability

If you use an LLM judge panel to evaluate model outputs, do not select or tune the panel on inter-judge agreement alone. Report agreement with humans and a shared-divergence measure such as SDP; include diverse human raters and check whether the human reference itself shows systematic bias. When you test a mitigation such as rubric changes or aggregation, measure whether it reduces shared divergence rather than only raising agreement with humans.

## Limitations & Critiques

SDP assumes human raters share no systematic bias, so any bias common to the human reference can be misattributed to judges. The study covers seven benchmarks and six judges; the exact judge models, mitigation details and human-rater sample sizes are not reported in the abstract. Correlation-based correction for attenuation also depends on measurement-error assumptions that may not hold for ordinal preference ratings. No code or data release is linked in the inspected metadata, and no independent reproduction was identified as of 2026-12-28. The findings are a warning about judge panels rather than a complete solution for judge alignment. Because SDP is a variance decomposition rather than a causal test, it cannot identify which judges are biased or which benchmark items cause divergence; the paper also does not provide per-benchmark mitigation results or a released artifact, so teams need their own human-rating study before adopting the metric as a gate.

## Reproductions & Follow-up Work

No code or data artifact is linked in the arXiv abstract checked on 2026-12-28, and no independent replication was found. The paper was posted on 2026-12-22. Replicating SDP would require per-judge and per-human ratings, which the abstract says were collected but does not publish in a linked repository.

## Relation to the Arsenal

This paper complements `schwinn-2026-coin-flip-safety`, which audits judge reliability under red-team distribution shift, and `dev-2026-judge-reliability-harness`, which perturbs judge inputs. It also relates to `zheng-2023-llm-as-a-judge`, `kc-2026-babeljudge` and `hu-2026-saber` on judge agreement, bias and uncertainty in evaluation.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36354)
- [arXiv](https://arxiv.org/abs/2612.36354)
