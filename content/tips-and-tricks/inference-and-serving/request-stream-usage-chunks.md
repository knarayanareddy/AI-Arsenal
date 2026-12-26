---
id: "request-stream-usage-chunks"
title: "Request the Final Usage Chunk on Streaming Calls"
category: "cost-reduction"
tags:
  - "streaming"
  - "monitoring"
  - "inference"
difficulty: "beginner"
impact: "medium"
time_to_implement: "10 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~10 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "openai-compatible-api"
  - "vllm-serving"
  - "usage-accounting"
gotchas:
  - "Clients that stop reading as soon as they see finish_reason can miss the final usage chunk, which arrives after the content chunks."
  - "The usage chunk can have an empty choices array or null content; parsers that index choices[0] without a guard crash on the last chunk."
metrics: []
related_tips:
  - "rate-limit-and-cap-spend-per-user"
  - "set-max-tokens-to-bound-tail-latency-and-cost"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/stable/features/per_request_metrics"
enrichment_notes: "Checked vLLM Per-Request Metrics docs on 2026-12-26: streaming usage/metrics attach to final chunk with stream_options.include_usage or --enable-force-include-usage; final chunk may be usage-only. Independent OpenRouter streaming docs (https://openrouter.ai/docs/api_reference/streaming) confirm the final accounting frame. No hands-on run."
---

## What & Why

Non-streaming responses carry token usage in the same JSON body. Streaming responses send content in many chunks, and vLLM attaches usage and per-request metrics to a final chunk only when usage reporting is enabled. Without `stream_options: {"include_usage": true}`, a client may see no token counts and cannot attribute cost or feed accurate budget alerts. Enabling the option adds one last chunk after the content; per-request timing metrics travel with it.

## Before / After

**Before:** the client sets `stream=True` and iterates `chunk.choices[0].delta.content`. Billing records show zero completion tokens for every streamed request, and the cost dashboard undercounts usage by the share of streaming traffic.

**After:** the request adds `stream_options={"include_usage": True}`. The loop handles chunks with empty choices and captures `chunk.usage` when it appears. Billing records match provider invoices, and the final chunk supplies per-request metrics where the server supports them.

```python
stream = client.chat.completions.create(
    model="qwen3-8b-chat",
    messages=[{"role": "user", "content": "Summarise this ticket."}],
    stream=True,
    stream_options={"include_usage": True},
)
usage = None
for chunk in stream:
    if chunk.usage:
        usage = chunk.usage
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
print("\nusage:", usage)
```

## Implementation

Enable usage on every streaming route that bills or meters tokens. Update the client parser to accept a final chunk whose `choices` is empty or whose content is null. On vLLM, you can also start the server with `--enable-force-include-usage` so clients cannot omit the final chunk by forgetting the option. Keep the final chunk separate from user-visible text so it is not rendered as an empty message.

## Gotchas

- Some SDKs surface the usage chunk with `choices=[]`; check the SDK version and handle both empty and missing fields.
- A proxy that terminates the stream on `finish_reason` can drop the usage chunk before it reaches billing code.
- For responses with `n > 1`, vLLM's per-request timing metrics are suppressed because they describe one stream, while token usage remains accurate.

## When NOT to Apply

- Non-streaming calls, which include usage in the response already.
- Providers or gateways that do not support `stream_options`; they may reject the parameter or ignore it.
- Purely local experimentation where you do not meter tokens or cost.

## Verification

Send one streaming request and confirm the last captured chunk contains `usage.prompt_tokens`, `usage.completion_tokens`, and `usage.total_tokens`. Check that `total_tokens` equals their sum. Run the same prompt in non-streaming mode and compare token counts. Review a sample of billing records to confirm streaming calls are no longer recorded as zero.
