---
id: "choose-speculative-decoding-strategy"
title: "Speculative Decoding Strategy: Separate Draft Model vs Looped-Model Block Speculation vs Quantized MoE Self-Speculation"
category: "serving-patterns"
decision_type: "fork"
decision_summary: "Choose a speculative decoding design by target architecture and training budget: separate draft model, looped-model block speculation, quantized MoE self-speculation, or reuse of acceptance as a risk signal."
approaches:
  - name: "Separate Draft Model With Disaggregated Training"
    description: "Use a smaller draft model or draft head to propose tokens that the target verifies. EAGLE-3 and DFlash need target hidden states for training; TorchSpec disaggregates draft training from target inference so hidden states do not have to be written and colocated at huge context lengths."
    when_to_use:
      - "A target model is large enough that draft training and target inference compete for the same GPU memory or capacity."
      - "You can run target inference and draft training on separate resources and need flexible inference-to-training capacity."
    when_not_to_use:
      - "The target is small enough that a draft model adds more verification and memory overhead than it saves."
      - "You cannot supply target hidden states or train a compatible draft model."
    tradeoffs:
      cost: "High training data path: TorchSpec's Kimi-K3 example uses about 300K samples up to 64K tokens and tens of terabytes of hidden states if generated offline."
      latency: "Reduces decode steps when acceptance is high; verification and draft overhead can outweigh the gain at low acceptance."
      accuracy: "Preserves the target model's output distribution when verification accepts only tokens consistent with the target."
      complexity: "Very high: disaggregated infrastructure, hidden-state handling, and draft training pipeline."
      compute-requirements: "Separate target inference and draft training capacity; at 64K context, TorchSpec says target weights and draft training state exceed memory per GPU."
  - name: "Looped-Model Block Speculation"
    description: "Pipeline block drafters across the loop dimension of a looped language model. LoopLattice reads the deepest available key and value at each prefix position, lets intermediate stages correct tentative tokens, and uses a confidence gate before the final stage commits in order."
    when_to_use:
      - "The target model is a looped language model that applies the same layers repeatedly and already supports block drafting."
      - "You want a decoder that preserves greedy autoregressive behaviour in exact arithmetic without retraining."
    when_not_to_use:
      - "The model is a standard non-looped transformer; loop-depth pipelining does not apply."
      - "You cannot add confidence-gated control or verify exact ordering of committed tokens."
    tradeoffs:
      cost: "Low training cost: LoopLattice pipelines existing block drafters without retraining."
      latency: "A naive overlap of drafting and verification reduced throughput by 14% relative to a four-block schedule on Ouro-1.4B; LoopLattice reports a 16% throughput gain over the fastest LoopMax rule per task on Ouro-1.4B."
      accuracy: "Preserves greedy autoregressive decoding in exact arithmetic; approximation and numerical effects still need testing."
      complexity: "High: loop-aware decoder scheduling, intermediate correction, and a confidence gate."
      scalability: "Depends on loop depth, block size, and hardware scheduling; tune per model."
  - name: "Quantized MoE Self-Speculation With Runtime Compensation"
    description: "Draft with low-bit routed experts in a Mixture-of-Experts model and verify in parallel with full-precision weights. The MoE diagnostic study attributes roughly 90% of the remaining acceptance gap, after sharing target KV caches, to numerical expert output error rather than routing mismatch."
    when_to_use:
      - "The target is a sparse MoE model and you want self-speculation without a separate draft model."
      - "You can add calibration-free runtime error compensation or dynamic precision inside the serving kernel."
    when_not_to_use:
      - "The model is dense; the MoE routing and expert-error structure does not apply."
      - "The serving stack cannot vary expert precision or share target KV caches between draft and verifier."
    tradeoffs:
      cost: "Medium to high: low-bit expert kernels plus runtime compensation and precision control."
      latency: "Low-bit drafting can raise accepted length, but runtime compensation adds computation inside the loop."
      accuracy: "The paper reports that static offline mixed-precision allocation is limited by cross-prompt expert shift, with Top-12 Jaccard of 0.46 on Granite-3.1-3B-A800M-Instruct."
      complexity: "Very high: MoE expert routing, shared KV caches, and dynamic precision kernels."
      compute-requirements: "Serving engine support for low-bit and full-precision expert execution in the same decoding loop."
  - name: "Speculative Acceptance as an Uncertainty Signal"
    description: "Reuse the drafter-target agreement computed during speculative decoding as a token-level second opinion for uncertainty, routing, or abstention. The paper reports that an offline estimator reproduces live vLLM acceptance token for token at 0.996 or higher for 10 of 11 drafters on 8B targets."
    when_to_use:
      - "You already run speculative decoding and need a low-cost signal for risky tool calls or abstention."
      - "You can calibrate an acceptance threshold on your own tasks and drafters."
    when_not_to_use:
      - "You do not use speculative decoding or cannot capture per-token acceptance decisions."
      - "You need a calibrated probability of correctness without evaluating threshold behaviour on real tasks."
    tradeoffs:
      cost: "Low: reuses acceptance decisions that serving systems currently discard."
      latency: "No extra model call; the signal is available during decoding."
      accuracy: "On tool calls, a small same-family drafter adds 0.017-0.019 AUROC over every free score of Qwen3-8B in the paper's tests; this is a modest gain that must be calibrated."
      complexity: "Medium: expose acceptance tokens from the serving engine and fit a threshold or classifier."
      data-requirements: "Labelled examples of accepted and rejected outputs on downstream tasks."
key_factors:
  - "Target architecture: standard dense transformer, looped language model, or sparse MoE."
  - "Whether a compatible draft model exists and whether its memory and training costs fit the serving budget."
  - "Hidden-state storage and target/draft training colocation limits for large context lengths."
  - "Acceptance length versus draft and verification overhead on the actual workload."
  - "Whether you need a token-level risk signal for tool calls, routing, or abstention."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Speculative decoding is being considered"] --> Loop{"Is the target a looped language model?"}
      Loop -->|"Yes"| Block["Pipeline block drafters with a confidence gate and ordered commits"]
      Loop -->|"No"| MoE{"Is the target a sparse MoE?"}
      MoE -->|"Yes"| Self["Draft with low-bit routed experts and add runtime error compensation"]
      MoE -->|"No"| Draft{"Do you have a compatible draft model and enough memory?"}
      Draft -->|"Yes"| Separate["Use a separate draft model; disaggregate draft training if hidden states are large"]
      Draft -->|"No"| Baseline["Use the target model without speculation or add capacity"]
      Block --> Signal["Expose acceptance for downstream risk checks if useful"]
      Self --> Signal
      Separate --> Signal
      Signal --> Eval["Measure throughput, accepted length, and task-level quality together"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-serving-stack"
  - "kv-cache-residency"
  - "choose-deployment-target"
  - "kv-cache-precision"
common_mistakes:
  - "Reporting accepted token length as end-to-end speedup without counting draft, verification, and scheduler overhead."
  - "Colocating draft training with target inference at long context when weights and training state exceed GPU memory; TorchSpec's 64K Kimi-K3 example shows that limit."
  - "Using static offline mixed-precision allocation for MoE self-speculation when expert selection shifts across prompts; the paper reports Top-12 Jaccard of 0.46."
  - "Overlapping loop stages without a confidence gate or ordered commit rule; a naive overlap reduced throughput by 14% on Ouro-1.4B."
  - "Assuming a looped-model decoder result transfers to a standard dense transformer."
  - "Discarding acceptance decisions when they could serve as a useful, low-cost uncertainty signal for tool calls."
tags: [inference, efficiency, quantization, caching]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Speculative decoding usually means a small draft model proposes tokens that a larger target verifies. Four papers posted on arXiv between 2026-12-20 and 2026-12-24 show that the design space is wider: TorchSpec deals with the training infrastructure for separate draft models, LoopLattice pipelines block drafters for looped language models, a MoE study fixes acceptance loss from quantized expert outputs, and another paper turns drafter-target agreement into a free uncertainty signal.

## The Decision

Match the strategy to the target architecture and the bottleneck. For a standard dense model, a separate draft model is the default if a compatible drafter fits the budget; if draft training is the bottleneck at long context, disaggregate training from target inference. For a looped language model, use loop-aware block speculation rather than treating it as a standard draft-target pair. For a sparse MoE, self-speculation with low-bit routed experts needs runtime error compensation because numerical expert error dominates the acceptance gap after KV sharing. If you already run speculative decoding, keep the acceptance decisions: they can serve as a risk signal for tool calls and abstention.

## Decision Framework

First identify the target architecture. Looped models repeat layers and need a scheduler that understands loop depth; MoE models route tokens to different experts and can suffer prompt-dependent expert shift; dense models fit the standard draft-target pattern. Next quantify training and memory cost: TorchSpec reports that for a frontier target such as Kimi-K3, a common data recipe contains about 300K samples of up to 64K tokens, and offline hidden-state generation writes tens of terabytes before draft training starts. At 64K context, target weights and draft training state together exceed per-GPU memory.

Then measure serving economics. Acceptance length is one input; draft cost, verification cost, and batch size determine whether throughput improves. LoopLattice reports that a naive overlap reduced throughput by 14% relative to a four-block schedule on Ouro-1.4B, while its gated pipeline gained 16% over the fastest LoopMax rule per task. For MoE self-speculation, the diagnostic study says roughly 90% of the remaining acceptance gap comes from numerical expert output error rather than routing mismatch, so a better router alone will not close it.

## Approach Deep-Dives

**Separate draft model and disaggregated training.** EAGLE-3 and DFlash require target hidden states for every token. Offline generation at frontier scale writes tens of terabytes of hidden states, and changing the target checkpoint or captured layers can force regeneration. TorchSpec separates target inference from draft training so each can run on appropriate capacity and the inference-to-training ratio is not fixed by colocation. This is a training infrastructure decision as much as a serving one: choose it when draft training data generation, not just decoding, dominates the budget.

**Looped-model block speculation.** LoopLattice targets looped language models that apply the same layers repeatedly. The drafter reads the deepest available key and value at each prefix position; intermediate loop stages correct tentative tokens; a confidence gate decides when the first stage overrides the draft; only the final stage commits tokens in order. The paper reports exact greedy autoregressive decoding in exact arithmetic and a 16% throughput improvement over the fastest LoopMax rule per task on Ouro-1.4B. Do not assume this carries over to dense models; the loop structure is what creates the pipeline opportunity.

**Quantized MoE self-speculation.** The MoE paper studies Granite-3.1-3B-A800M-Instruct, drafting with low-bit routed experts and verifying with full-precision weights in parallel. After sharing target KV caches, about 90% of the remaining acceptance gap comes from numerical expert output error rather than routing mismatch. Static offline mixed-precision allocation is limited because expert selection shifts across prompts, with Top-12 Jaccard of 0.46. The proposed VECD-MoE and inversion-free VECD-GS mechanisms compensate at runtime, without calibration. This approach needs a serving engine that can run different expert precisions inside the same decoding loop.

**Speculative acceptance as a risk signal.** Speculative decoding already computes whether a cheap drafter agreed with the target for each token, then usually discards that result. The paper reports an offline estimator that reproduces live vLLM acceptance token for token at 0.996 or higher for 10 of 11 drafters on 8B targets. On BFCL tool calls, a small same-family drafter adds 0.017-0.019 AUROC over every free score of Qwen3-8B. That is a modest but useful signal; calibrate it on your tasks before using it to block a tool call or route to abstention.

## Common Mistakes

- **Confusing accepted tokens with wall-clock speedup.** Measure end-to-end latency and throughput with draft and verification costs included.
- **Ignoring the hidden-state bill.** Disaggregate draft training when tens of terabytes of hidden states or per-GPU memory limits make colocated training impractical.
- **Using the wrong speculation pattern for the architecture.** Do not apply loop-pipelining to a standard transformer or a draft-target pipeline to a looped model without checking semantics.
- **Trusting static MoE precision allocation across prompts.** Expert shift changes which precision is safe; use runtime compensation or re-profile.
- **Dropping the confidence gate.** Naive stage overlap can reduce throughput even when acceptance is high.
- **Throwing away acceptance decisions.** If you need a token-level risk signal, reuse the agreement data rather than adding another full critic model.

## When This Guidance Might Be Outdated

This page is marked evolving because the four mechanisms are new and tied to specific models and serving stacks. LoopLattice depends on looped-model architecture and block-drafting support; the MoE compensation results are on one Granite model configuration; TorchSpec's limits come from Kimi-K3 at 64K context. As serving engines add native support for disaggregated draft training, runtime MoE compensation, or loop-aware decoding, the engineering cost will drop. Re-benchmark acceptance rate, throughput, and task quality when the target model, quantization, context length, or engine changes.

## Related Decisions

- [Choosing an LLM Serving Stack](./choose-serving-stack.md) determines whether the engine can expose acceptance signals and run speculative decoding.
- [KV Cache Residency: GPU HBM vs Remote CPU Pool vs SSD-Backed Sparse Cache](./kv-cache-residency.md) affects the memory budget available for draft and target models.
- [Choosing a Deployment Target](./choose-deployment-target.md) changes which latency and throughput tradeoffs matter.
- [KV Cache Precision: Uniform Low-Bit vs Functional-Feedback Mixed Precision vs Critical-Layer Protection](./kv-cache-precision.md) covers precision changes that interact with quantized drafting.

## Resources

- [TorchSpec: A Framework for Disaggregated Speculative Decode Training](https://arxiv.org/abs/2612.40677) — arXiv:2612.40677, posted 2026-12-24; hidden-state storage and training disaggregation.
- [Pipelining the Loop Lattice: Exact Block-Speculative Decoding for Looped Language Models](https://arxiv.org/abs/2612.33353) — arXiv:2612.33353, posted 2026-12-20; loop-aware block speculation.
- [Closing the Quantization Gap at Runtime: Online Error Compensation and Dynamic Precision for MoE Speculative Decoding](https://arxiv.org/abs/2612.40254) — arXiv:2612.40254, posted 2026-12-24; quantized MoE acceptance diagnosis and compensation.
- [Speculative Decoding Already Knows Where Your Model Is Unsure](https://arxiv.org/abs/2612.35041) — arXiv:2612.35041, posted 2026-12-21; acceptance as an uncertainty signal.
- [Choosing an LLM Serving Stack](./choose-serving-stack.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
