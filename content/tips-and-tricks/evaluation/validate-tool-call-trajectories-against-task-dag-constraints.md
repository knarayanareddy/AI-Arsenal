---
id: "validate-tool-call-trajectories-against-task-dag-constraints"
title: "Validate Tool-Call Trajectories Against Task DAG Constraints"
category: "debugging-llm-apps"
tags:
  - evaluation
  - agents
  - tool-use
  - graphs
difficulty: "intermediate"
impact: "high"
time_to_implement: "4 hours"
phase: evaluation
effort: hours
estimated_time: "~4 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - tool-calling-evals
  - workflow-agents
gotchas:
  - "A strict reference path rejects valid alternative workflows; encode only the predecessors and data dependencies the domain requires, not one exact call sequence"
  - "Showing ground truth to an LLM judge can backfire: AgentJudgeBench found alignment dropped for GPT-5.4 and Gemini-2.5-Pro with ground truth, consistent with over-anchoring"
  - "LLM judges without ground truth cluster in a narrow band on hard tasks; a judge score alone is not a reliable verdict on tool-call validity"
source_url: https://aclanthology.org/2026.emnlp-main.659/
related_tips:
  - evaluate-raw-execution-trajectories-not-closing-summary
  - report-tool-choice-arguments-and-outcome-separately
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked AgentJudgeBench (EMNLP 2026, https://aclanthology.org/2026.emnlp-main.659/) on 2026-12-26: 3,808 instances, six DAG topologies; judge alignment falls with difficulty and over-anchors on ground truth. Independent ToolSandbox (https://arxiv.org/abs/2408.04682) scores intermediate and final milestones over a trajectory. No run."
---

## What & Why

Tool-calling tasks have dependency structure: you cannot refund a payment before reading it, or deploy before tests pass. AgentJudgeBench (EMNLP 2026) studied LLM judges on workflow DAGs and found that alignment degrades with task difficulty, drops faster without ground truth, and that on hard queries without ground truth six judges converge into a narrow 77–82% band regardless of model scale. Checking prerequisite edges and argument constraints programmatically gives a deterministic verdict; keep the LLM rubric for qualities a DAG cannot judge.

## Before / After

**Before:**

```text
Judge prompt: "Does the trajectory complete the task? Score 1-10."
```

The judge must mentally track tool order, intermediate values, and missing prerequisites, and may be persuaded by a confident final message.

**After:**

```python
DAG = {
    "refund_payment": {"requires": ["get_payment"], "arg_links": {"payment_id": "get_payment.payment_id"}},
    "close_ticket": {"requires": ["add_comment", "refund_payment"]},
}
def validate_trajectory(calls):
    done = {}
    errors = []
    for call in calls:
        rule = DAG.get(call.name, {})
        missing = [p for p in rule.get("requires", []) if p not in done]
        if missing:
            errors.append(f"{call.name}: missing prerequisite {missing}")
            continue
        for arg, source in rule.get("arg_links", {}).items():
            if call.args.get(arg) != done[source[0]][source[1]]:
                errors.append(f"{call.name}: {arg} does not match prior call")
        if call.ok:
            done[call.name] = call.args | call.output
    return {"valid": not errors, "errors": errors}
```

## Implementation

Represent each task's required data and action dependencies as a DAG over tool names and resource IDs. Traverse the recorded trajectory in order: check that each guarded call has successful prerequisites for the same resource, that required arguments match earlier outputs, and that no forbidden tool ran. Produce a binary validity result plus specific error codes. Grade final answer quality, style, or sufficiency with a separate rubric judge; do not ask that judge to re-derive DAG validity. If you show a reference trajectory to the judge, keep it out of the deterministic validator and test whether it improves or harms alignment on your task.

## Gotchas

- Multiple valid paths exist; scoring against one reference path punishes a better alternative.
- A failed prerequisite must not satisfy later requirements.
- Argument-link checks need exact IDs; fuzzy matching can hide wrong-resource actions.
- Judges may reward a clear final summary while missing missing steps; keep trajectory checks separate.

## When NOT to Apply

- The task has no required ordering, such as collecting independent facts from several tools; a DAG would over-constrain it.
- The deliverable is a final artifact graded independently of how it was produced; trajectory validity is optional diagnostics.
- Rapid exploration where the correct workflow is unknown and the DAG cannot be defined before running; use expert review instead.

## Verification

Feed known-good and known-bad trajectories (missing prerequisite, wrong resource ID, failed prerequisite) and confirm the validator labels each correctly. Compare validator scores with human labels on a sample and report agreement. Run the judge with and without ground truth on the same sample to check for over-anchoring. Report validity separately from final-answer quality so a valid process with a wrong answer is not scored as fully correct.
