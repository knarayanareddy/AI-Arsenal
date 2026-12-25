---
title: "Architectures Research"
section: "research/architectures"
auto_generated: false
---

# Architectures Research

## What belongs here

Model design contributions: attention variants, mixture-of-experts routing, positional encoding schemes, context-length extension techniques, efficient-transformer alternatives, and state-space models (Mamba and successors) — papers whose primary contribution is a change to model architecture itself, not to how a model is trained or served.

## What does NOT belong here

A paper whose primary contribution is field-defining enough to redefine how the field thinks (not just how models are built) belongs in `foundational/` instead — see `vaswani-2017-attention.md` there, whose core contribution is architectural but which is classified as foundational because it is a required-knowledge paper, not merely an architecture paper. A paper about accelerating inference for an existing architecture (quantization, speculative decoding, KV-cache tricks) belongs in `inference-and-efficiency/`.

## Engineering frame

When I am choosing or evaluating a model architecture (attention mechanism, MoE vs. dense, context-extension approach), which papers established the tradeoffs I'm actually weighing?

## Reading order guidance

- This folder is currently empty — a genuine content gap in the existing catalog, not an oversight (see `.migration/research-audit-report.md` for the audit finding: zero existing entries have a primary contribution that is architecture-design-specific without also being field-defining enough for `foundational/`).
- Candidate future additions flagged for a maintainer to evaluate against the Pre-authoring Gate: Mixture-of-Experts routing papers (e.g. Switch Transformer, Mixtral's routing approach), RoPE/ALiBi positional encoding papers, and Mamba/state-space-model papers — none of these are yet in the catalog.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Architectures in This Phase

### Recently Added

- [Recurloop Transformer: Superposition Across Depth and Tokens](./feng-2026-recurloop-transformer.md)
- [Kronecker Delta Rule for Long Context Linear Attention](./hartl-2026-kronlstm.md)
- [MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale](./lai-2026-minimax-sparse-attention-2.md)
- [LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?](./tian-2026-looptitan.md)
- [Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE](./tu-2026-nested-moe.md)
- [Rewirable Circuits in Transformers with Loom Attention](./xiao-2026-loom-attention.md)
- [Native Position Reindexing for Sparse Attention](./zhu-2026-rirope.md)
- [NExT-GPT: Any-to-Any Multimodal LLM](./next-gpt.md)
- [GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](./ainslie-2023-gqa.md)
- [Flamingo: a Visual Language Model for Few-Shot Learning](./alayrac-2022-flamingo.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](./ainslie-2023-gqa.md) — Introduced grouped-query attention — sharing each key/value head across a group of query heads — cutting KV-cache memory several-fold with near-zero quality loss; now the default attention configuration in almost every open LLM
- [Flamingo: a Visual Language Model for Few-Shot Learning](./alayrac-2022-flamingo.md) — Bridged a frozen vision encoder and a frozen LLM with trainable cross-attention (Perceiver Resampler + gated cross-attention), enabling few-shot vision-language tasks from interleaved image-text prompts — the template most modern VLMs follow.
- [DeepSeek-V3 Technical Report](./deepseek-ai-2024-deepseek-v3.md) — DeepSeek-V3: a 671B-parameter MoE (37B active) trained for a reported ~$5.6M of GPU time that matched frontier closed models — proof that systems co-design (MLA, FP8 training, aux-loss-free MoE routing, MTP) collapses the frontier cost curve
- [Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity](./fedus-2021-switch-transformer.md) — Simplified mixture-of-experts to top-1 routing (one expert per token), showing sparse models reach the same quality as dense ones up to 7× faster per FLOP — the recipe that made MoE the standard architecture for frontier-scale efficiency
- [Recurloop Transformer: Superposition Across Depth and Tokens](./feng-2026-recurloop-transformer.md) — Combines vertical depth loops and horizontal cross-token loops with gated RMS-rescaled feedback and two-stream multiplexing; at matched tokens and FLOPs it reports up to 2.39x FLOP efficiency and 1.64x-1.85x H100 training speedups.
- [Gemma 4 Technical Report](./gemma-team-2026-gemma4.md) — Open-weight, natively multimodal model family (2.3B-31B, dense + MoE) with a thinking mode and an encoder-free 12B that ingests raw audio and image patches -- the strongest open-weight option at small/mid scale as of mid-2026
- [Mamba: Linear-Time Sequence Modeling with Selective State Spaces](./gu-2023-mamba.md) — Introduced selective state-space models with input-dependent dynamics and a hardware-aware parallel scan, achieving Transformer-quality language modeling with linear-time inference — the strongest attention alternative, now shipping in hybrid production models
- [Kronecker Delta Rule for Long Context Linear Attention](./hartl-2026-kronlstm.md) — KronLSTM adds a Kronecker Delta Rule update to xLSTM's linear attention, revising targeted associations along one matrix direction; it is competitive with DeltaNet models and strongest on long-context benchmarks.
- [Denoising Diffusion Probabilistic Models](./ho-2020-ddpm.md) — Made diffusion models practical for high-quality image generation by training a network to reverse a gradual noising process, establishing the denoising-diffusion recipe behind modern image and video generators
- [Mixtral of Experts](./jiang-2024-mixtral.md) — Proved sparse mixture-of-experts works at open-weights scale: Mixtral 8x7B matched or beat Llama 2 70B while activating only 13B parameters per token, making MoE the default architecture for efficient frontier models
- [MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale](./lai-2026-minimax-sparse-attention-2.md) — Co-designs sparse attention with GPU constraints: shared-KV MQA main branch, low-precision index branch and a 2-layer lookahead; deployed in MiniMax-M4, it cuts per-token per-layer KV cache 4x and reaches 4.48x/8.00x MSA TFLOP/s in FP8 prefill/decoding.
- [BLIP-2: Bootstrapping Language-Image Pre-training with Frozen Image Encoders and Large Language Models](./li-2023-blip2.md) — Connected a frozen image encoder to a frozen LLM with a small trainable Querying Transformer (Q-Former), two-stage trained — reaching strong VQA/captioning with a tiny fraction of trainable parameters, the efficient bridge pattern behind many open VLMs.
- [Visual Instruction Tuning (LLaVA)](./liu-2023-llava.md) — Connected a frozen CLIP vision encoder to a LLaMA-family LLM with just a linear projection, trained on GPT-4-generated visual instruction data — establishing the minimal recipe (encoder + projector + LLM) behind most open vision-language models
- [NExT-GPT: Any-to-Any Multimodal LLM](./next-gpt.md) — NExT-GPT combines a language model with modality encoders and diffusion decoders so one instruction-tuned system can perceive and generate text, images, video, and audio in arbitrary combinations.
- [RWKV: Reinventing RNNs for the Transformer Era](./peng-2023-rwkv.md) — A linear-attention RNN that trains in parallel like a Transformer but runs inference like an RNN -- O(1) memory per token and no growing KV cache, trading some expressivity for constant-cost, unbounded-context generation
- [Learning Transferable Visual Models From Natural Language Supervision](./radford-2021-clip.md) — CLIP: contrastive training on 400M web image-text pairs yields a shared vision-language embedding space enabling zero-shot classification — the component that underlies multimodal LLM vision encoders, text-to-image guidance, and cross-modal retrieval
- [Robust Speech Recognition via Large-Scale Weak Supervision](./radford-2022-whisper.md) — Whisper: a plain encoder-decoder transformer trained on 680K hours of weakly-labeled web audio achieves human-competitive, zero-shot-robust speech recognition across 96+ languages — and its released weights became the default open ASR component
- [High-Resolution Image Synthesis with Latent Diffusion Models](./rombach-2022-ldm.md) — Ran diffusion in a compressed latent space rather than pixel space, cutting compute enough to make high-resolution, text-conditioned image generation practical — the architecture behind Stable Diffusion
- [RoFormer: Enhanced Transformer with Rotary Position Embedding](./su-2021-rope.md) — Introduced rotary position embeddings (RoPE), which encode positions by rotating query/key vectors so attention depends on relative distance — now the position encoding of essentially every open LLM and the mechanism behind most context-extension tricks
- [LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?](./tian-2026-looptitan.md) — Controlled experiments find parameter revisit in looped MoE buys almost nothing: removing revisit preserved all gains, which came from network shape, residual scale (a lower learning rate on revisited layers) and added compute.
- [Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE](./tu-2026-nested-moe.md) — Adapts one pretrained MoE into a nested family of intact-expert sub-models; at half capacity Qwen3.5-35B-A3B kept 97.1% of teacher accuracy while using 45.9% less BF16 weight memory.
- [Rewirable Circuits in Transformers with Loom Attention](./xiao-2026-loom-attention.md) — Loom attention lets a Transformer rewire circuits at every token by interweaving vertical attention over earlier heads with horizontal attention over tokens; LoomFormer matches Transformers trained with over 3x compute.
- [Native Position Reindexing for Sparse Attention](./zhu-2026-rirope.md) — Co-designs positional encoding with sparse attention by reindexing each query's selected tokens to consecutive positions during training and inference; RiRoPE gained 6.14 RULER points at 64K and 4.40 HELMET points on OLMo-3-7B.
