---
title: "Debugging and Observability Tips & Tricks"
section: "tips-and-tricks/debugging-and-observability"
auto_generated: false
---

# Debugging and Observability Tips & Tricks

## What belongs here

Interventions for tracing setup, log structuring, prompt/response capture, error classification, latency profiling, and cost attribution at the debugging/observability layer.

## What does NOT belong here

Building a full observability platform or choosing a tracing vendor is a disguised architecture decision and belongs in `build-examples/` or `architectures/`, not here. A tip about growing or versioning an eval dataset from real failures belongs in `evaluation/`, even though it starts from a debugging trace, since the mechanism (dataset construction) lives there.

## Quick-start: highest impact tips in this phase

- [Keep the Smallest Failing Prompt for Every Recurring Issue](./add-a-minimal-reproduction-prompt.md) — reduce failures to a minimal, reusable reproduction case
- [Log Both the Raw Model Output and the Parsed Result](./log-raw-and-parsed-model-outputs.md) — distinguish model malformation from parser bugs
- [Redact Secrets and Sensitive Data Before Writing to Traces](./redact-secrets-before-tracing.md) — strip credentials and PII before data reaches the trace store

## Tips in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Debugging And Observability in This Phase

### Recently Added

- [Log the Semantic Contract Beside Numeric Answers](./log-the-semantic-contract-beside-numeric-answers.md)
- [Track Per-Agent Model Calls and Tool Starts With Tracing Callbacks](./track-per-agent-model-calls-and-tool-starts-with-tracing-callbacks.md)
- [Store Online Eval Scores on the Trace That Produced Them](./attach-online-eval-scores-to-traces.md)
- [Separate Synthetic, Canary, and Eval Traffic From User-Facing Metrics](./exclude-synthetic-traffic-from-user-metrics.md)
- [Log Cache Lookup Score, Threshold, and Outcome on Every Request](./log-cache-lookup-score-and-outcome.md)
- [Log Context Compaction Events With Token Counts and Dropped IDs](./log-context-compaction-events-and-dropped-ids.md)
- [Log Stream Abort Reason and Partial Output on Early Termination](./log-stream-abort-reason-and-partial-output.md)
- [Record Agent Loop Exit Reason and Iteration Count on Every Run](./record-agent-loop-exit-reason-and-iteration-count.md)
- [Record the Tool List Exposed to the Model and the Tool It Chose](./record-available-tools-and-selected-tool.md)
- [Record Provider Request IDs Alongside Your Own Trace IDs](./record-provider-request-ids-in-llm-spans.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Keep the Smallest Failing Prompt for Every Recurring Issue](./add-a-minimal-reproduction-prompt.md) — 
- [Alarm on Empty and Unparseable Responses](./alarm-on-empty-and-unparseable-responses.md) — 
- [Store Online Eval Scores on the Trace That Produced Them](./attach-online-eval-scores-to-traces.md) — 
- [Capture the Starting State and Tool Fixtures Needed to Replay Agent Runs](./capture-starting-state-and-tool-fixtures-for-replay.md) — 
- [Classify Failures by Root Cause Before Changing Prompts](./classify-failures-before-fixing-prompts.md) — 
- [Propagate Application Request IDs Into Every LLM Trace](./correlate-llm-traces-with-request-ids.md) — 
- [Correlate Multi-Run Agent Traces With a Conversation ID](./correlate-multi-run-agent-traces-with-conversation-id.md) — 
- [Capture Sampled Traces Before Real Users Hit the System](./do-not-launch-without-trace-sampling.md) — 
- [Separate Synthetic, Canary, and Eval Traffic From User-Facing Metrics](./exclude-synthetic-traffic-from-user-metrics.md) — 
- [Give Every Side-Effecting Tool a Durable Operation ID](./give-every-side-effecting-tool-a-durable-operation-id.md) — 
- [Inspect Retrieved Chunks Alongside the Answer When Debugging Hallucinations](./inspect-retrieved-chunks-beside-the-answer.md) — 
- [Log Cache Lookup Score, Threshold, and Outcome on Every Request](./log-cache-lookup-score-and-outcome.md) — 
- [Log Context Compaction Events With Token Counts and Dropped IDs](./log-context-compaction-events-and-dropped-ids.md) — 
- [Log Denied Tool Calls With Stable Reason Codes](./log-denied-tool-calls-with-reason-codes.md) — 
- [Break Down Latency by Pipeline Stage Before Optimizing Anything](./log-latency-by-pipeline-stage.md) — 
- [Log Both the Raw Model Output and the Parsed Result](./log-raw-and-parsed-model-outputs.md) — 
- [Log the Retrieved Context for Every RAG Answer](./log-retrieved-context.md) — 
- [Log Stream Abort Reason and Partial Output on Early Termination](./log-stream-abort-reason-and-partial-output.md) — 
- [Log the Semantic Contract Beside Numeric Answers](./log-the-semantic-contract-beside-numeric-answers.md) — 
- [Log Token Counts and Cost Per Request](./log-token-counts-and-cost-per-request.md) — 
- [Make Tool-Argument and Content Logging Opt-In by Default](./make-tool-argument-logging-opt-in-by-default.md) — 
- [Pin and Log the Model Version in Every Trace](./pin-and-log-the-model-version-in-traces.md) — 
- [Prefer ID References Over Copying Metadata Into Log Records](./prefer-id-references-over-copying.md) — 
- [Propagate traceparent Through MCP and Tool Calls](./propagate-traceparent-through-mcp-and-tool-calls.md) — 
- [Read a Sample of Production Traces Every Week](./read-a-sample-of-production-traces-every-week.md) — 
- [Record Agent Loop Exit Reason and Iteration Count on Every Run](./record-agent-loop-exit-reason-and-iteration-count.md) — 
- [Record the Tool List Exposed to the Model and the Tool It Chose](./record-available-tools-and-selected-tool.md) — 
- [Record Provider Request IDs Alongside Your Own Trace IDs](./record-provider-request-ids-in-llm-spans.md) — 
- [Record Structured Output Validation Errors and Repair Attempts](./record-structured-output-validation-errors-and-repairs.md) — 
- [Record the Fully Rendered Prompt Sent to the Model](./record-the-fully-rendered-prompt-sent-to-the-model.md) — 
- [Redact Secrets and Sensitive Data Before Writing to Traces](./redact-secrets-before-tracing.md) — 
- [Replay a Failing Trace With Exactly One Variable Changed](./replay-the-same-trace-with-one-variable-changed.md) — 
- [Set an Explicit Data Retention Policy for Stored Prompts Before Launch](./review-data-retention-for-prompts.md) — 
- [Sample Traces by Failure Signal, Not Only at Random](./sample-traces-by-failure-signal-not-only-at-random.md) — 
- [Log Provider, Parser, Timeout, and Business-Rule Failures as Distinct Categories](./separate-model-errors-from-app-errors.md) — 
- [Set Temperature to Zero When Reproducing Bugs](./set-temperature-to-zero-when-reproducing-bugs.md) — 
- [Store the Exact Prompt Version in Every Trace](./store-prompt-version-in-every-trace.md) — 
- [Store the Trace ID With Every User Feedback Event](./store-trace-id-with-user-feedback.md) — 
- [Trace Query Rewrites, Metadata Filters, and Reranker Scores](./trace-query-rewrites-filters-and-reranker-scores.md) — 
- [Trace Tool Call Arguments and Return Values, Not Just Final Answers](./trace-tool-inputs-and-outputs.md) — 
- [Track Per-Agent Model Calls and Tool Starts With Tracing Callbacks](./track-per-agent-model-calls-and-tool-starts-with-tracing-callbacks.md) — 
- [Track Refusal and Non-Answer Rates as a First-Class Regression Signal](./track-refusal-rates-as-a-regression-signal.md) — 
- [Use OpenTelemetry GenAI Attribute Names for Model Spans](./use-genai-semantic-conventions-for-model-spans.md) — 
- [Version the Judge Prompt and Rubric on Every Eval Score](./version-the-judge-prompt-and-rubric-in-scores.md) — 
- [Wrap Each Retry in a Child Span With Attempt Number and Backoff](./wrap-each-retry-in-a-child-attempt-span.md) — 
