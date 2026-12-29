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

- [The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache](./bicsi-2026-2kb-token-shared-kv-cache.md)
- [Does Sparse Attention Fail the Heads That Copy?](./das-2026-sparse-attention-copy-heads.md)
- [Incidence Transformers: Scalable Hypergraph Attention for Relational Reasoning](./dezoort-2026-incidence-transformers.md)
- [Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning](./elsayed-2026-looped-weight-space-programming.md)
- [StaVER: A Probabilistic Formulation for Stable Routing in Mixture-of-Experts](./liang-2026-staver-moe-routing.md)
- [SIEVE: Estimate-Aware Clustering in the Query-Induced Space for Sparse Attention](./nguyen-2026-sieve-sparse-attention.md)
- [HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models](./qiu-2026-hylin-hybrid-linear-attention.md)
- [Marlin: Recurrent KV Memory for Looped Language Models](./sarantinos-2026-marlin-recurrent-kv-memory.md)
- [Linear-Attention Transformers Are Turing Complete: A Machine-Checked Proof in Lean 4](./sun-2026-linear-attention-turing-complete.md)
- [HALO: Hybrid Attention-Linear Block Diffusion Language Models](./yang-2026-halo-hybrid-block-diffusion.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [HLA: Hadamard Linear Attention](./ackermann-2026-hadamard-linear-attention.md) — Moves the nonlinearity of linear attention after query-key similarity, giving a higher-degree rational approximation to softmax without tensor reshaping; tested on a large video diffusion transformer.
- [Atlas: Multi-Scale Attention Improves Long Context Image Modeling](./agrawal-2025-atlas.md) — Atlas uses multi-scale attention with O(log N) image scales and bidirectional cross-scale communication; at 1024px on high-res ImageNet-100 it reaches 91.04% while running 4.3x faster than ConvNeXt-B.
- [GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](./ainslie-2023-gqa.md) — Introduced grouped-query attention — sharing each key/value head across a group of query heads — cutting KV-cache memory several-fold with near-zero quality loss; now the default attention configuration in almost every open LLM
- [Flamingo: a Visual Language Model for Few-Shot Learning](./alayrac-2022-flamingo.md) — Bridged a frozen vision encoder and a frozen LLM with trainable cross-attention (Perceiver Resampler + gated cross-attention), enabling few-shot vision-language tasks from interleaved image-text prompts — the template most modern VLMs follow.
- [The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache](./bicsi-2026-2kb-token-shared-kv-cache.md) — Compresses all layers of a token's KV cache into one shared 2 KB int4 code attended directly in a fused Triton kernel, keeping 98.8-99.3% of bf16 LongBench quality while cutting KV memory 64-72x.
- [Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities](./comanici-2025-gemini-2-5.md) — Google technical report on the Gemini 2.X family: 2.5 Pro combines reasoning, long context, multimodal input up to three hours of video, and agentic use, while 2.5 Flash offers lower compute and latency.
- [Does Sparse Attention Fail the Heads That Copy?](./das-2026-sparse-attention-copy-heads.md) — Shared sparse-attention indexers can miss tokens that copying heads need; a diagnostic finds 20-30 point copying losses with little perplexity change, while private tokens for those heads recover 13 points.
- [DeepSeek-V3 Technical Report](./deepseek-ai-2024-deepseek-v3.md) — DeepSeek-V3: a 671B-parameter MoE (37B active) trained for a reported ~$5.6M of GPU time that matched frontier closed models — proof that systems co-design (MLA, FP8 training, aux-loss-free MoE routing, MTP) collapses the frontier cost curve
- [Incidence Transformers: Scalable Hypergraph Attention for Relational Reasoning](./dezoort-2026-incidence-transformers.md) — Incidence transformers treat hyperedges as tokens updated beside entities, with structure-masked attention and a CoupledP parameterization; they reach 69.8-70.0% full-event efficiency on HyPER with one transferred learning rate.
- [Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning](./elsayed-2026-looped-weight-space-programming.md) — Asking an LLM to write one algorithm step into a looped transformer's weights solves 100% of Maze-Hard test mazes with a 20K-weight model where gradient descent solves 0%, and generalizes to 100,000x100,000 mazes.
- [Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity](./fedus-2021-switch-transformer.md) — Simplified mixture-of-experts to top-1 routing (one expert per token), showing sparse models reach the same quality as dense ones up to 7× faster per FLOP — the recipe that made MoE the standard architecture for frontier-scale efficiency
- [Recurloop Transformer: Superposition Across Depth and Tokens](./feng-2026-recurloop-transformer.md) — Combines vertical depth loops and horizontal cross-token loops with gated RMS-rescaled feedback and two-stream multiplexing; at matched tokens and FLOPs it reports up to 2.39x FLOP efficiency and 1.64x-1.85x H100 training speedups.
- [Gemma 4 Technical Report](./gemma-team-2026-gemma4.md) — Open-weight, natively multimodal model family (2.3B-31B, dense + MoE) with a thinking mode and an encoder-free 12B that ingests raw audio and image patches -- the strongest open-weight option at small/mid scale as of mid-2026
- [Mamba: Linear-Time Sequence Modeling with Selective State Spaces](./gu-2023-mamba.md) — Introduced selective state-space models with input-dependent dynamics and a hardware-aware parallel scan, achieving Transformer-quality language modeling with linear-time inference — the strongest attention alternative, now shipping in hybrid production models
- [Log-Linear Attention](./guo-2025-log-linear-attention.md) — Replaces the fixed-size state of linear attention with a logarithmically growing set of hidden states, keeping matmul-rich training and log-linear compute while adding capacity that pure RNN-style attention lacks.
- [Kronecker Delta Rule for Long Context Linear Attention](./hartl-2026-kronlstm.md) — KronLSTM adds a Kronecker Delta Rule update to xLSTM's linear attention, revising targeted associations along one matrix direction; it is competitive with DeltaNet models and strongest on long-context benchmarks.
- [Denoising Diffusion Probabilistic Models](./ho-2020-ddpm.md) — Made diffusion models practical for high-quality image generation by training a network to reverse a gradual noising process, establishing the denoising-diffusion recipe behind modern image and video generators
- [Mixtral of Experts](./jiang-2024-mixtral.md) — Proved sparse mixture-of-experts works at open-weights scale: Mixtral 8x7B matched or beat Llama 2 70B while activating only 13B parameters per token, making MoE the default architecture for efficient frontier models
- [Sliding-window beats linear attention](./jolicoeur-martineau-2026-sliding-window-beats-linear-attention.md) — Compares sliding-window attention with attention sinks against retrofitted linear-attention models; SWA matches or beats them across tasks and scores 2–10x higher on long-context reasoning, with no extra training.
- [MiniMax Sparse Attention](./lai-2026-minimax-sparse-attention.md) — MSA adds a lightweight per-GQA-group block indexer before exact block-sparse attention, and reports 28.4x less attention compute at 1M context on a 109B model with 14.2x prefill and 7.6x decoding speedups on H800.
- [MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale](./lai-2026-minimax-sparse-attention-2.md) — Co-designs sparse attention with GPU constraints: shared-KV MQA main branch, low-precision index branch and a 2-layer lookahead; deployed in MiniMax-M4, it cuts per-token per-layer KV cache 4x and reaches 4.48x/8.00x MSA TFLOP/s in FP8 prefill/decoding.
- [BLIP-2: Bootstrapping Language-Image Pre-training with Frozen Image Encoders and Large Language Models](./li-2023-blip2.md) — Connected a frozen image encoder to a frozen LLM with a small trainable Querying Transformer (Q-Former), two-stage trained — reaching strong VQA/captioning with a tiny fraction of trainable parameters, the efficient bridge pattern behind many open VLMs.
- [StaVER: A Probabilistic Formulation for Stable Routing in Mixture-of-Experts](./liang-2026-staver-moe-routing.md) — StaVER replaces hard top-k MoE routing with Bayesian sampling from a latent expert-assignment distribution; across eight benchmarks it gains up to 2.6 points and cuts estimated training FLOPs about 18%.
- [Visual Instruction Tuning (LLaVA)](./liu-2023-llava.md) — Connected a frozen CLIP vision encoder to a LLaMA-family LLM with just a linear projection, trained on GPT-4-generated visual instruction data — establishing the minimal recipe (encoder + projector + LLM) behind most open vision-language models
- [ReGLA: Refining Gated Linear Attention](./lu-2025-regla.md) — Refines gated linear attention in three places — feature maps, normalization, and the gating mechanism — and reports better results than earlier GLA on training from scratch and continual pre-training.
- [On State Reduction in Linear Attention](./nazari-2026-state-reduction-linear-attention.md) — Trained linear-attention states are often low-rank, so key and query matrices can be structurally pruned after pretraining; the authors report halving the recurrent state with only a modest perplexity increase.
- [NExT-GPT: Any-to-Any Multimodal LLM](./next-gpt.md) — NExT-GPT combines a language model with modality encoders and diffusion decoders so one instruction-tuned system can perceive and generate text, images, video, and audio in arbitrary combinations.
- [SIEVE: Estimate-Aware Clustering in the Query-Induced Space for Sparse Attention](./nguyen-2026-sieve-sparse-attention.md) — SIEVE clusters keys in the query-induced score space instead of by angular similarity, so long-context sparse attention keeps the tokens that matter at a fixed KV budget.
- [RWKV: Reinventing RNNs for the Transformer Era](./peng-2023-rwkv.md) — A linear-attention RNN that trains in parallel like a Transformer but runs inference like an RNN -- O(1) memory per token and no growing KV cache, trading some expressivity for constant-cost, unbounded-context generation
- [Mixture of Sparse Attention: Content-Based Learnable Sparse Attention via Expert-Choice Routing](./piekos-2025-mosa.md) — MoSA uses expert-choice routing to let each attention head choose k tokens, cutting per-head attention from O(T²) to O(k² + T) and reporting up to 27% better perplexity than dense attention at equal compute.
- [HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models](./qiu-2026-hylin-hybrid-linear-attention.md) — HyLin routes visual queries through constant-state linear attention and text queries through exact softmax attention, retaining 25% full-attention layers; it reports 2.1x prefill and 3.6x decode speedup at 64K with 3.4x less memory.
- [Learning Transferable Visual Models From Natural Language Supervision](./radford-2021-clip.md) — CLIP: contrastive training on 400M web image-text pairs yields a shared vision-language embedding space enabling zero-shot classification — the component that underlies multimodal LLM vision encoders, text-to-image guidance, and cross-modal retrieval
- [Robust Speech Recognition via Large-Scale Weak Supervision](./radford-2022-whisper.md) — Whisper: a plain encoder-decoder transformer trained on 680K hours of weakly-labeled web audio achieves human-competitive, zero-shot-robust speech recognition across 96+ languages — and its released weights became the default open ASR component
- [High-Resolution Image Synthesis with Latent Diffusion Models](./rombach-2022-ldm.md) — Ran diffusion in a compressed latent space rather than pixel space, cutting compute enough to make high-resolution, text-conditioned image generation practical — the architecture behind Stable Diffusion
- [Marlin: Recurrent KV Memory for Looped Language Models](./sarantinos-2026-marlin-recurrent-kv-memory.md) — Marlin adds parameter-free recurrent KV memory to looped LMs: projecting hidden states onto the embedding manifold and writing virtual KV slots lifts unseen two-hop accuracy from 0% to 95.5-99.6% after brief fine-tuning.
- [Gated Sparse Attention: Combining Computational Efficiency with Training Stability for Long-Context Language Models](./shen-2026-gated-sparse-attention.md) — GSA merges gated attention with learned sparse selection: in 1.7B models trained on 400B tokens it reports 12–16x speedup at 128K, perplexity 6.03 to 5.70, and loss spikes cut by 98%.
- [RoFormer: Enhanced Transformer with Rotary Position Embedding](./su-2021-rope.md) — Introduced rotary position embeddings (RoPE), which encode positions by rotating query/key vectors so attention depends on relative distance — now the position encoding of essentially every open LLM and the mechanism behind most context-extension tricks
- [Linear-Attention Transformers Are Turing Complete: A Machine-Checked Proof in Lean 4](./sun-2026-linear-attention-turing-complete.md) — A Lean 4 proof shows single-layer linear-attention transformers can simulate any partial recursive function with exact rational arithmetic; fixed precision reduces them to regular languages.
- [LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?](./tian-2026-looptitan.md) — Controlled experiments find parameter revisit in looped MoE buys almost nothing: removing revisit preserved all gains, which came from network shape, residual scale (a lower learning rate on revisited layers) and added compute.
- [Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE](./tu-2026-nested-moe.md) — Adapts one pretrained MoE into a nested family of intact-expert sub-models; at half capacity Qwen3.5-35B-A3B kept 97.1% of teacher accuracy while using 45.9% less BF16 weight memory.
- [Rewirable Circuits in Transformers with Loom Attention](./xiao-2026-loom-attention.md) — Loom attention lets a Transformer rewire circuits at every token by interweaving vertical attention over earlier heads with horizontal attention over tokens; LoomFormer matches Transformers trained with over 3x compute.
- [HALO: Hybrid Attention-Linear Block Diffusion Language Models](./yang-2026-halo-hybrid-block-diffusion.md) — HALO adapts hybrid attention-linear models to block diffusion with decomposed bidirectional GDN and associative draft memory; a 9B model fine-tuned from Qwen3.5-9B beats its autoregressive baseline and LLaDA-2.1-flash.
- [MappedAttention: Grouping Similar Keys into Virtual Pages for Sparse Attention](./ye-2026-mapped-attention-virtual-pages.md) — MappedAttention groups similar KV blocks into virtual pages with coherent router keys without moving the cache; at 1M tokens it runs the router 7.88x faster and the decode step 1.39x faster than the original router.
- [Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention](./yuan-2025-native-sparse-attention.md) — Trains sparse attention end to end: NSA mixes compressed coarse tokens with selected fine-grained tokens in a hardware-aligned kernel, and models pretrained with it match or beat full attention while running faster at 64K context.
- [SpargeAttention: Accurate and Training-free Sparse Attention Accelerating Any Model Inference](./zhang-2025-spargeattention.md) — SpargeAttn applies a two-stage online filter and softmax-aware quantization to sparse attention without retraining, and reports end-to-end speedups on language, image, and video models without losing their metrics.
- [Native Position Reindexing for Sparse Attention](./zhu-2026-rirope.md) — Co-designs positional encoding with sparse attention by reindexing each query's selected tokens to consecutive positions during training and inference; RiRoPE gained 6.14 RULER points at 64K and 4.40 HELMET points on OLMo-3-7B.
