---
id: tracing-slow-sql-in-datasette-with-opentelemetry
title: "Tracing Slow SQL in Datasette with OpenTelemetry"
entry_type: guide
section: skills
description: "Use Datasette's built-in OpenTelemetry spans and the local OTel viewer to find a slow SQL query, inspect its trace, and verify an index fix"
tags:
  - observability
  - tracing
  - monitoring
  - data
related_entries:
  - llm-observability
  - evals-in-production
  - evaluation-methodology
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Sources: Simon Willison, Using OpenTelemetry Traces in Datasette to fix slow SQL (2026-12-22), datasette-otel-viewer README, and Datasette OpenTelemetry internals docs. Verified the viewer install command and privacy defaults; no database benchmark was run."
---

## Overview

Data agents and dashboards often fail on a single slow SQL statement rather than on the model. Simon Willison's 2026-12-22 Advent Day 22 post shows a practical way to find it: Datasette records OpenTelemetry traces for requests and a span for every SQL query, and Alex Garcia uses the local `datasette-otel-viewer` plugin to trace a slow query in a dashboard built on seven million flights, then fixes it with indexes. The same span data can be exported to a central OpenTelemetry backend when local debugging is not enough.

## Why It's in the Arsenal

[LLM Observability](./llm-observability.md) covers traces for model calls and agent steps. This guide addresses the database hop beneath a data agent: a query tool can look healthy in the agent trace while the SQL span takes seconds. The viewer's trace waterfall and slow-SQL list make that hop visible without running Jaeger or Grafana, and the plugin's privacy defaults are an important part of using it on shared instances.

## Key Features

- Datasette records a trace for every request and spans for SQL queries, template renders, and plugin tasks, plus metrics such as query durations and write-queue depth.
- `datasette-otel-viewer` adds a private viewer at `/-/otel` with a trace list, span waterfalls, slowest endpoints, slowest SQL statements, and metric charts.
- The viewer stores spans and metrics in a local SQLite database (`otel.db`) and defaults to 72 hours or 100,000 spans, whichever limit is reached first.
- `datasette-otel-otlp-exporter` sends traces to OTLP endpoints, and `datasette-otel-file-exporter` exports JSON or Parquet locally or to S3.
- The raw tables — `traces`, `spans`, `metrics`, and `metric_points` — are ordinary Datasette tables that can be queried with SQL.

## Architecture / How It Works

Instrumentation lives inside Datasette: a request starts a trace, and each SQL query creates a child span with attributes including the SQL text. The viewer plugin installs an OpenTelemetry `TracerProvider` when first imported and writes spans to `otel.db`; it drops spans produced by its own writes so it does not create a recursive tracing loop. Because only a provider it installed can suppress those writes, installing another provider or loading `datasette-otel-file-exporter` first changes which sinks receive spans. Metrics are different: the viewer can add its reader to an existing `MeterProvider`. In production, export to your existing OTLP collector instead of relying on the local viewer as the only store.

## Getting Started

Run a local instance with the viewer installed. The README's one-liner requires Datasette 1.0a41 or higher and uses `--prerelease=allow`:

```bash
uvx --prerelease=allow \
  --with datasette-otel-viewer \
  --with 'datasette>=1a41' \
  datasette my_data.db --root
```

Open the root link, exercise the slow dashboard or agent task, then choose **OpenTelemetry** from the menu or visit `/-/otel`. Sort the trace list by duration. Open the slow trace, select the SQL span, and inspect its attributes to see the statement and its query duration. The video walkthrough on seven million flights shows the next step: add the needed indexes, rerun the same workload, and compare the SQL span duration and endpoint p95 before and after.

For a broader debugging setup, install `datasette-otel-viewer` with `datasette-otel-file-exporter` to keep Parquet or JSON exports; for a central collector, use `datasette-otel-otlp-exporter` and confirm exporter/provider loading order. Keep `otel.db` out of public deployments.

## Use Cases

1. **Slow dashboard endpoint:** find the trace whose SQL span dominates request time, instead of guessing from total endpoint latency.
2. **Agent SQL tool latency:** compare query spans across model runs and identify whether prompt changes caused broader table scans.
3. **Index verification:** keep before-and-after traces for the same query workload and use the waterfall as evidence that the index shortened the SQL span.
4. **Local privacy-preserving debugging:** inspect production-like data on a laptop without sending spans to a hosted service.

## Strengths

The viewer needs no external observability stack and stores data in normal SQLite tables. The trace waterfall keeps request context while the slow-SQL list ranks the exact statements to investigate. Export options provide a path from local debugging to a shared OpenTelemetry backend without changing Datasette instrumentation.

## Limitations / When NOT to Use

The plugin stores the text of every SQL query, including visitor-supplied SQL on a public instance, so `otel.db` must be handled like a production database; the viewer is private by default for that reason. It does not automatically instrument model calls or agent tool loops outside Datasette, so an LLM trace needs separate instrumentation. Provider loading order can prevent spans from reaching one sink, and the default 72-hour retention loses history. The guide's seven-million-flight example is a demo, not a benchmark of Datasette query performance; verify your own query plans and indexes.

## Integration Patterns

Treat Datasette SQL spans as the storage layer of a broader trace: propagate a request or conversation ID through the agent and attach the Datasette trace ID to your model trace. Pair this with [LLM Observability](./llm-observability.md) for model spans and [Evals in Production](./evals-in-production.md) for end-to-end quality checks. Use the timing data to prioritise the query and caching work described in the [Retrieval Strategy](../../architectures/data-strategy/choose-retrieval-strategy.md) page only when the bottleneck is actually retrieval latency, not missing indexes.

## Resources

- [Using OpenTelemetry Traces in Datasette to fix slow SQL (Datasette Advent Day 22)](https://simonwillison.net/2026/Dec/22/opentelemetry-traces/) — 2026-12-22.
- [Datasette Advent Day 22 video](https://datasette.io/videos/day-22-opentelemetry-traces)
- [datasette-otel-viewer repository](https://github.com/datasette/datasette-otel-viewer)
- [datasette-otel-viewer on PyPI](https://pypi.org/project/datasette-otel-viewer/)
- [Datasette OpenTelemetry documentation](https://docs.datasette.io/en/latest/internals.html)
- [LLM Observability](./llm-observability.md)
- [Evals in Production](./evals-in-production.md)

## Buzz & Reception

Simon Willison published the walkthrough as Advent Day 22 on 2026-12-22. The example uses Datasette's existing OpenTelemetry support added by Alex Garcia earlier in the year, plus the three Otel plugins listed in the post. No independent performance comparison or user report was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
