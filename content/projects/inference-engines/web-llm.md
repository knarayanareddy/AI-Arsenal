---
id: web-llm
name: WebLLM
version_tracked: null
artifact_type: library
category: llms
subcategory: inference-engines
description: "In-browser LLM inference engine that runs WebGPU-accelerated models through a TypeScript SDK and an OpenAI-compatible API"
github_url: "https://github.com/mlc-ai/web-llm"
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: MLC AI
tags: [llm, inference, streaming, local, edge, structured-output]
maturity: beta
cost_model: open-source
github_stars: 19524
github_stars_last_30d: 13
trending_score: 31
last_commit: "2026-12-12"
docs_url: "https://webllm.mlc.ai/docs/"
demo_url: null
paper_url: "https://arxiv.org/abs/2412.15803"
paper_id: null
phase: inference-engine
domain: [language, multimodal]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "The browser-native inference runtime in the MLC stack, moving token generation and JSON-mode structured output into the client through WebGPU."
best_for:
  - "You want an LLM chat or extraction feature to run inside the browser after a one-time model download, without sending prompts to a server."
  - "You are building a TypeScript web app and want an OpenAI-shaped chat-completions API, streaming, seeding, and JSON-mode output on top of WebGPU."
  - "You need offline-capable client-side inference or a privacy boundary where user text stays on the device."
avoid_if:
  - "Your users' browsers lack WebGPU or the device has too little memory for the chosen quantized checkpoint; you need a server fallback."
  - "You need guaranteed throughput for many concurrent requests or a controlled GPU fleet; browser hardware and thermal limits are outside your control."
  - "You need the newest model architectures on release day; only models converted to the MLC format and listed in the prebuilt configuration are supported without extra compilation."
upstream_dependencies: []
downstream_consumers: []
alternatives: [huggingface-transformers-js, vllm-mlx, onnxruntime]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: webllm.mlc.ai docs, GitHub README and arXiv:2412.15803. Independent: Effloow analysis of WebLLM cold starts, service workers and WebGPU limits (https://effloow.com/articles/webllm-browser-inference-production-limits-2026) confirms browser GPU constraints; no browser test run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

WebLLM is an in-browser LLM inference engine from the MLC AI project. It runs model inference inside the browser with WebGPU acceleration and exposes an OpenAI-compatible chat-completions interface through the `@mlc-ai/web-llm` TypeScript package. The README describes streaming, JSON-mode structured generation, logit-level controls, seeding, web-worker and extension examples, and a catalog of prebuilt MLC models.

## Why it's in the Arsenal

Most catalog inference engines assume you own a server or a GPU host. WebLLM represents a different deployment boundary: the user's browser is the runtime, and the model is fetched and cached on the client. That makes it relevant to privacy-sensitive applications, offline demos, and edge web products where a server round trip is undesirable or impossible. It is also a concrete reference for how an OpenAI-style API can be implemented on top of WebGPU and compiled model libraries.

## Architecture

WebLLM runs a WebAssembly model library and GPU kernels inside the browser, accelerated through WebGPU. A TypeScript `MLCEngine` object created by `CreateMLCEngine()` downloads and caches a model shard set, then handles chat completions and streaming through an OpenAI-shaped API. Structured JSON generation runs in the WebAssembly portion of the library, while computation can be moved to web workers or service workers to keep the UI thread responsive. Models must be compiled into the MLC format and registered in the model configuration; custom models require that compilation step before the browser can load them.

## Ecosystem Position

WebLLM overlaps with Transformers.js, which also runs models in the browser but takes a different path through ONNX or WebGPU backends, and with server-side engines such as vLLM that assume a controlled GPU host. It is a companion to MLC LLM rather than a replacement: MLC LLM covers native and server deployment of the same compiled-model approach. Compared with ONNX Runtime, WebLLM focuses on LLM chat and structured generation rather than general ML graph execution. It complements client applications that need a server-side cloud provider as a fallback when WebGPU is absent.

## Getting Started

Install the package and create an engine against one of the prebuilt models. Model download happens on first load and may take time, so the README recommends showing progress to the user:

```bash
npm install @mlc-ai/web-llm
```

```typescript
import { CreateMLCEngine } from "@mlc-ai/web-llm";
const engine = await CreateMLCEngine("Llama-3.1-8B-Instruct-q4f32_1-MLC");
const reply = await engine.chat.completions.create({
  messages: [{ role: "user", content: "Hello" }],
});
```

Check the official documentation and model list for the current WebGPU support matrix and available checkpoints.

## Key Use Cases

1. **Client-side assistants**: add chat or summarization to a web app while keeping prompts and responses on the user's device after model download.
2. **Structured extraction in the browser**: use JSON-mode generation for form filling or document extraction without a backend inference service.
3. **Offline or low-connectivity web apps**: cache the model locally so repeated sessions do not require network access for inference.
4. **Browser extension prototypes**: reuse the engine in Chrome extensions or web workers where a full server deployment is impractical.

## Strengths

- Runs inference inside the browser with no server process, which creates a strong data-locality boundary.
- Offers an OpenAI-compatible TypeScript API with streaming, JSON-mode output, seeding, and custom sampling controls.
- Supports web-worker and service-worker patterns, plus examples for web apps and Chrome extensions.
- Backed by the MLC project, documentation, and a published paper describing the engine.

## Limitations

- WebGPU availability and device memory limit which models run; users on unsupported browsers or small GPUs need a server fallback.
- First-load model downloads are large and can take significant time; caching helps only after the first successful download.
- The browser cannot guarantee the throughput, isolation, or availability of a server cluster, and thermal throttling can change latency during long sessions.
- Only MLC-converted models appear in the prebuilt catalog; a new architecture requires compiling and publishing weights before WebLLM can use it.
- The README marks function calling as work in progress, so agent-style tool use should be tested carefully.

## Relation to the Arsenal

WebLLM is the browser-side option in the inference-engine phase, next to [MLC LLM](./mlc-llm.md) for native and server deployment and [Transformers.js](./huggingface-transformers-js.md) for ONNX-based browser inference. For server-side GPU engines, compare [vLLM](./vllm.md) or [ONNX Runtime](./onnxruntime.md).

## Resources

- [GitHub repository](https://github.com/mlc-ai/web-llm)
- [WebLLM documentation](https://webllm.mlc.ai/docs/)
- [WebLLM model list](https://webllm.mlc.ai/models/)
- [Paper: WebLLM](https://arxiv.org/abs/2412.15803)
- [WebLLM Chat demo](https://chat.webllm.ai/)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
