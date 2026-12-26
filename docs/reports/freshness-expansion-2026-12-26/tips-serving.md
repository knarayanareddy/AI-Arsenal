# Tips slice report — inference-and-serving and fine-tuning

- Target: 25 new tips
- Actual: 25 (13 in `content/tips-and-tricks/inference-and-serving/`, 12 in `content/tips-and-tricks/fine-tuning/`)
- Date: 2026-12-26
- All entries: `enrichment_status: draft`, `verification_status: community-reported`, `added_by: repo-maintainer`, `added_date` / `last_reviewed` = `2026-12-26`
- Each tip is under the 400-word ceiling (highest: 392 words).

## Entries

| ID | Path | Primary URL | Verification note |
|---|---|---|---|
| `tune-chunked-prefill-budget` | `content/tips-and-tricks/inference-and-serving/tune-chunked-prefill-budget.md` | https://docs.vllm.ai/en/latest/configuration/optimization.html | Fetched vLLM Optimization and Tuning; confirmed V1 chunked prefill defaults, decode priority, `max_num_batched_tokens` tradeoff and disabled-mode constraint. No hands-on benchmark. |
| `separate-prefill-and-decode-pools` | `content/tips-and-tricks/inference-and-serving/separate-prefill-and-decode-pools.md` | https://docs.vllm.ai/en/latest/usage/disagg_prefill.html | Fetched vLLM Disaggregated Prefilling docs; confirmed experimental status, separate TTFT/ITL tuning, tail ITL claim, no throughput gain. |
| `set-stable-model-aliases` | `content/tips-and-tricks/inference-and-serving/set-stable-model-aliases.md` | https://docs.vllm.ai/en/stable/cli/serve | Fetched vLLM serve CLI reference; confirmed `--served-model-name` behavior, default to `--model`, first-name response/metrics rule. |
| `constrain-json-with-guided-decoding` | `content/tips-and-tricks/inference-and-serving/constrain-json-with-guided-decoding.md` | https://docs.vllm.ai/en/latest/features/structured_outputs | Checked vLLM Structured Outputs page; confirmed xgrammar/guidance backends and Pydantic-to-`response_format` example. |
| `enable-sse-keep-alive-for-idle-streams` | `content/tips-and-tricks/inference-and-serving/enable-sse-keep-alive-for-idle-streams.md` | https://docs.vllm.ai/en/stable/cli/serve | Fetched vLLM serve CLI reference; confirmed `--sse-keep-alive-interval` sends SSE comment lines during idle streaming and defaults to 0. |
| `track-queue-depth-and-ttft-metrics` | `content/tips-and-tricks/inference-and-serving/track-queue-depth-and-ttft-metrics.md` | https://docs.vllm.ai/en/latest/design/metrics.html | Fetched vLLM Metrics design page; confirmed TTFT/inter-token histograms, waiting/running gauges, kv-cache usage and Grafana query pattern. |
| `test-fp8-kv-cache-on-long-contexts` | `content/tips-and-tricks/inference-and-serving/test-fp8-kv-cache-on-long-contexts.md` | https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache | Fetched vLLM Quantized KV Cache docs and vLLM FP8 KV-cache post; confirmed FP8 dtype, default scales/calibration, skip-layers guidance and head-dim-256 prefill caveat. |
| `match-tool-call-parser-to-model` | `content/tips-and-tricks/inference-and-serving/match-tool-call-parser-to-model.md` | https://docs.vllm.ai/en/latest/features/tool_calling.html | Fetched vLLM Tool Calling docs; confirmed required flags, named `tool_choice` 400 without parser, per-model parser/template examples. |
| `pin-snapshots-and-serve-offline` | `content/tips-and-tricks/inference-and-serving/pin-snapshots-and-serve-offline.md` | https://huggingface.co/docs/huggingface_hub/package_reference/environment_variables | Fetched HF environment variable reference; confirmed `HF_HUB_OFFLINE=1` blocks Hub HTTP, uses only cache and fails when a file is missing. |
| `enable-batch-invariant-kernels` | `content/tips-and-tricks/inference-and-serving/enable-batch-invariant-kernels.md` | https://docs.vllm.ai/en/stable/features/batch_invariance | Fetched vLLM Batch Invariance docs; confirmed beta status, `VLLM_BATCH_INVARIANT=1` and batch-size/order independence claim. |
| `set-shutdown-timeout-to-drain-streams` | `content/tips-and-tricks/inference-and-serving/set-shutdown-timeout-to-drain-streams.md` | https://docs.vllm.ai/en/stable/cli/serve | Checked vLLM serve CLI (`--shutdown-timeout`, default 0) and Kubernetes pod termination docs (default 30s grace, preStop before SIGTERM). No cluster test. |
| `request-stream-usage-chunks` | `content/tips-and-tricks/inference-and-serving/request-stream-usage-chunks.md` | https://docs.vllm.ai/en/stable/features/per_request_metrics | Fetched vLLM Per-Request Metrics docs; confirmed usage/metrics attach to final streaming chunk only with `stream_options.include_usage` or server force flag. |
| `scope-prompt-cache-keys-per-tenant` | `content/tips-and-tricks/inference-and-serving/scope-prompt-cache-keys-per-tenant.md` | https://developers.openai.com/api/docs/guides/prompt-caching | Fetched OpenAI Prompt caching and vLLM v0.33 Security docs; confirmed cache-hit probing, per-customer `prompt_cache_key`, `cache_salt` and not-an-isolation-boundary caveat. |
| `filter-overlong-sft-examples` | `content/tips-and-tricks/fine-tuning/filter-overlong-sft-examples.md` | https://huggingface.co/docs/trl/reducing_memory_usage | Fetched TRL Reducing Memory Usage and SFTConfig docs; confirmed default `max_length=1024`, `keep_start`, packing strategies and multimodal caveat. |
| `append-eos-to-completion-labels` | `content/tips-and-tricks/fine-tuning/append-eos-to-completion-labels.md` | https://huggingface.co/docs/trl/sft_trainer | Fetched TRL SFT Trainer docs and source; confirmed EOS addition for non-conversational completions and end-of-turn token stop-token handling. |
| `use-all-linear-lora-targets` | `content/tips-and-tricks/fine-tuning/use-all-linear-lora-targets.md` | https://huggingface.co/docs/peft/main/en/package_reference/lora | Fetched PEFT LoRA reference and conceptual guide; confirmed `target_modules="all-linear"` scope (linear/Conv1D, output layer excluded), dropout parameter, merge function. |
| `merge-qlora-into-fp16-base` | `content/tips-and-tricks/fine-tuning/merge-qlora-into-fp16-base.md` | https://huggingface.co/docs/peft/main/en/conceptual_guides/lora | Fetched PEFT merge docs and PEFT issue #3134 (2026-04-11 QLoRA re-quantisation degradation); also read Unsloth merge notes. No merge run. |
| `enable-packing-with-flash-attention` | `content/tips-and-tricks/fine-tuning/enable-packing-with-flash-attention.md` | https://huggingface.co/docs/trl/reducing_memory_usage | Fetched TRL Reducing Memory Usage and Chat Templates docs; confirmed SFT+FlashAttention requirement, BFD strategies, mask need and context-parallel incompatibility. |
| `train-in-bf16-on-modern-gpus` | `content/tips-and-tricks/fine-tuning/train-in-bf16-on-modern-gpus.md` | https://huggingface.co/docs/trl/speeding_up_training | Fetched TRL Speeding Up Training; confirmed bf16 guidance for Ampere (A100, RTX 30xx) or newer and fp16 for older GPUs. |
| `set-effective-batch-with-gradient-accumulation` | `content/tips-and-tricks/fine-tuning/set-effective-batch-with-gradient-accumulation.md` | https://huggingface.co/docs/trl/distributing_training | Fetched TRL Distributing Training; confirmed effective batch formula and equivalent 1-GPU/8-GPU examples. |
| `use-inference-chat-template-for-tool-calls` | `content/tips-and-tricks/fine-tuning/use-inference-chat-template-for-tool-calls.md` | https://huggingface.co/docs/trl/sft_trainer | Fetched TRL SFT Trainer tool-calling format and Chat Templates docs; confirmed `messages` with `tool_calls`/`tool` roles plus `tools` schema column and assistant-loss generation-marker requirement. |
| `filter-dpo-pairs-for-length-bias` | `content/tips-and-tricks/fine-tuning/filter-dpo-pairs-for-length-bias.md` | https://huggingface.co/docs/trl/dpo_trainer | Fetched TRL DPO Trainer docs; confirmed default sigmoid loss, SimPO `sigmoid_norm` length normalization and preference-pair format. |
| `set-max-lora-rank-for-multi-lora-serving` | `content/tips-and-tricks/fine-tuning/set-max-lora-rank-for-multi-lora-serving.md` | https://docs.vllm.ai/en/latest/features/lora.html | Fetched vLLM LoRA Adapters docs; confirmed `--enable-lora`, `--lora-modules`, max-rank guidance (use actual highest, do not oversize), default 16 and runtime-loading env var. |
| `set-fresh-lr-schedule-when-resuming` | `content/tips-and-tricks/fine-tuning/set-fresh-lr-schedule-when-resuming.md` | https://huggingface.co/docs/trl/sft_trainer | Fetched TRL SFT Trainer docs; confirmed `resume_from_checkpoint` restores model/optimizer/scheduler states, distinguishing crash recovery from a new stage. |
| `set-pad-token-and-mask-for-base-models` | `content/tips-and-tricks/fine-tuning/set-pad-token-and-mask-for-base-models.md` | https://huggingface.co/docs/trl/sft_trainer | Fetched TRL SFT Trainer docs; confirmed padding token required, EOS fallback, ignore-index -100 label masking and deprecated `pad_token` argument. |

## Rejected or deferred candidates

- Chunk-size variants beyond one parameter tip: duplicate of `tune-batch-size-against-tail-latency` and `cap-concurrent-requests-with-admission-control`.
- General KV-cache hit-rate measurement and prefix caching: existing `measure-kv-cache-hit-rate` and `enable-prefix-caching-for-shared-system-prompts`.
- Speculative decoding thresholds: existing `use-speculative-decoding-for-latency-critical-paths`.
- Separate prompt-masking and format-matching tips: existing `mask-prompt-tokens-in-the-training-loss` and `match-training-and-inference-prompt-formats`.
- Generic LoRA and QLoRA setup: existing `start-with-lora-before-full-fine-tuning` and `use-qlora-to-fit-larger-models-on-one-gpu`.
- Packing with too few steps: existing `skip-sample-packing-when-too-few-steps`.
- Model-specific vLLM flags (for example parser names for niche models) were not expanded into separate tips; one parser-matching tip covers the failure mode.
- No dead or unsupported source URLs were admitted; every listed `source_url` was read through search results and/or direct page fetch on 2026-12-26.

## Validation

Run from the repository root after the final edits:

- `node scripts/validate-schema.js` — exit 0 (no findings for these folders).
- `node scripts/validate-taxonomy.js` — exit 0 (no findings for these folders).
- `node scripts/validate-structure.js` — exit 0; 2,052 content entries checked, no findings for these folders. Two heuristic title warnings were fixed before this pass.
- `node scripts/validate-internal-links.js` — exit 0; 2,148 files and 10,049 relative links checked.
- `node scripts/validate-editorial-quality.js --all` — exit 0; 454 baseline findings, all suppressed; no new findings.
- `node scripts/check-duplicates.js` — exit 0; 2,052 content entries checked, duplicate ID check passed.

No generated files, existing entries, scripts, schemas, or other agents' reports were edited. No generation or commit was run.
