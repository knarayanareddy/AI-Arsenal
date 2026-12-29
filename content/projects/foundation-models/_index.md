---
title: "Foundation Models"
section: "projects/foundation-models"
auto_generated: false
---

# Foundation Models

## What belongs here

Open-weight LLMs, embedding models, multimodal models, and speech models — the weights themselves plus their official training/inference reference code.

## What does NOT belong here

Runtimes that serve these weights (llama.cpp, vLLM, Ollama) belong in [Inference Engines](../inference-engines/_index.md); frameworks you build agent or RAG applications on top of belong in [Frameworks](../frameworks/_index.md).

## Relation to the Tools vertical

Foundation-model entries document the model itself — its architecture, training approach, and position in the model ecosystem — not how to operate it in production. Several models here also have a corresponding entry under `content/tools/model-layer/` for hosted/managed access; check each entry's `corresponding_tool_entry` field.

## Decision guidance

Before selecting a foundation model:
- Key question to ask: does this model's architecture, license, and current-generation status (not a superseded predecessor) actually fit my constraints?
- If you need usage guidance rather than architectural depth: see [tools/model-layer/](../../tools/model-layer/_index.md) and [tools/serving-and-deployment/](../../tools/serving-and-deployment/_index.md)
- See [Choose an LLM](../../architectures/model-selection/choose-llm.md) for cross-cutting selection guidance

## Projects in this category

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Foundation Models in This Phase

### Recently Added

- [Agent-Venus](./agent-venus.md)
- [DM1-Flash](./dm1-flash.md)
- [Hy4.1 Flash](./hy4-1-flash.md)
- [Hydra 1 Flash](./hydra-1-flash.md)
- [LongCat-AudioDiT2](./longcat-audiodit2.md)
- [SenseNova-Decision 4B](./sensenova-decision-4b.md)
- [Superintelligence 1](./superintelligence-1.md)
- [Theta](./theta.md)
- [ACE-Step 1.5](./ace-step-1-5.md)
- [ActionMesh](./actionmesh.md)

### Most Popular

- [Whisper](./whisper.md) — ⭐ 115772
- [DeepSeek-V3 / R1](./deepseek-v3-r1.md) — ⭐ 105071
- [Segment Anything (SAM)](./segment-anything.md) — ⭐ 55331
- [VoxCPM](./voxcpm.md) — ⭐ 44726
- [ChatTTS](./chattts.md) — ⭐ 40065
- [Bark](./bark.md) — ⭐ 39421
- [OpenVoice](./openvoice.md) — ⭐ 38492
- [CLIP (OpenAI)](./clip.md) — ⭐ 34728
- [Fish Speech](./fish-speech.md) — ⭐ 34368
- [Open-Sora](./open-sora.md) — ⭐ 29984

### Browse All

- [ACE-Step 1.5](./ace-step-1-5.md) — Open-source music foundation model that generates full songs locally with a planner LM, DiT decoder, editing, and LoRA training
- [ActionMesh](./actionmesh.md) — Meta Reality Labs' video-to-animated-3D-mesh model that generates 4D meshes in under a minute and can animate an existing mesh
- [Agent-Venus](./agent-venus.md) — Ant inclusionAI's open multimodal MoE agents for tool use, terminal coding, browser, search and computer use, with safety training
- [AudioCraft (Meta)](./audiocraft.md) — Meta's audio-generation library and open models — MusicGen for text-conditioned music, AudioGen for sound effects, built on the EnCodec codec
- [awesome-japanese-llm](./awesome-japanese-llm.md) — Volunteer-maintained catalogue of Japanese LLMs with per-model context length, pretraining corpus and license columns
- [Bark](./bark.md) — A transformer text-to-audio model from Suno that generates speech, non-speech sounds, music, and sound effects from text prompts via GPT-style audio tokens and
- [BGE / FlagEmbedding (BAAI)](./bge-embeddings.md) — BAAI's open embedding and reranker family — BGE-M3's dense+sparse+multi-vector retrieval made it the default self-hosted choice for multilingual RAG
- [RWKV-LM](./blinkdl-rwkv-lm.md) — RNN-architecture language model that trains in parallel and decodes one token at a time with no KV cache
- [Chatterbox (Resemble AI)](./chatterbox.md) — Resemble AI's open-source zero-shot TTS family in sizes from 110M to 500M, covering CPU-real-time Nano, one-step Turbo and 23-language Multilingual V3
- [ChatTTS](./chattts.md) — AGPL-3.0 dialogue-oriented TTS from 2noise with token-level prosody control, zero-shot speaker sampling and a streaming audio path
- [CLIP (OpenAI)](./clip.md) — OpenAI's Contrastive Language-Image Pre-training model, MIT-licensed, aligning image and text encoders into one embedding space for zero-shot classification
- [Command R+](./command-r-plus.md) — Cohere model family oriented toward enterprise RAG, tool use, and multilingual workflows
- [CosyVoice](./cosyvoice.md) — Multilingual text-to-speech model family from Alibaba with zero-shot voice cloning, cross-lingual synthesis, and streaming generation
- [DeepSeek-OCR](./deepseek-ocr.md) — DeepSeek vision-language OCR model studying optical context compression by encoding long text as compact vision tokens
- [DeepSeek-V3 / R1](./deepseek-v3-r1.md) — DeepSeek open-weight MoE and reasoning model family known for strong cost-performance
- [DeepSeek-VL](./deepseek-vl.md) — DeepSeek's open vision-language model family for real-world multimodal understanding, combining a hybrid vision encoder with an LLM for document, chart
- [spleeter](./deezer-spleeter.md) — MIT-licensed TensorFlow library with pretrained models that split a music mix into vocals, drums, bass, and accompaniment
- [Dia](./dia-tts.md) — A 1.6B-parameter open dialogue text-to-speech model from Nari Labs that generates multi-speaker conversational audio, including non-verbal cues
- [DiffusionVL](./diffusionvl.md) — ECCV 2026 framework that translates pretrained autoregressive language and vision-language models into diffusion VLMs
- [DINOv3](./dinov3.md) — Meta's self-supervised vision foundation model family producing high-quality dense features for segmentation, depth, retrieval, and geospatial tasks
- [DM1-Flash](./dm1-flash.md) — Dexmal's 5B robot foundation model unifying reasoning and dexterous manipulation with Thinking and Non-Thinking modes
- [EmotiVoice](./emotivoice.md) — A multi-voice, prompt-controlled text-to-speech engine from NetEase Youdao that synthesizes English and Chinese speech with explicit emotion control via style
- [F5-TTS](./f5-tts.md) — Flow-matching open TTS with zero-shot voice cloning from seconds of reference audio — the fully non-autoregressive design that made open cloning fast and simple
- [dinov2](./facebookresearch-dinov2.md) — Self-supervised vision foundation model whose ViT backbones are the default feature extractor when no labels exist
- [Falcon 3](./falcon-3.md) — TII open model family with compact 1B to 10B text-only variants for local deployment
- [Fara](./fara.md) — Microsoft's Fara-7B multimodal agentic model for computer use, with browser-task training and the WebTailBench benchmark
- [FastFrames](./fastframes.md) — Apple's autoregressive two-step video diffusion models, FastFrames-S (1.3B) and FastFrames-L (14B), for 480p video at interactive latency
- [FireRedAudio](./fireredaudio.md) — FireRedTeam's 9B audio language model with decoupled understanding and generation for ASR, TTS, speech editing, and long-audio grounding
- [Fish Speech](./fish-speech.md) — An open text-to-speech model family using a dual autoregressive transformer over grouped audio tokens with the Firefly neural codec for fast
- [FLiTo](./flito.md) — Apple's one-step image-to-3D model that predicts 3D Gaussians and meshes in 0.2 seconds on a B200 GPU or 3.2 seconds on an M5 Max MacBook
- [FLUX (Black Forest Labs)](./flux.md) — Black Forest Labs' rectified-flow image generation family — FLUX.1 [dev]/[schnell] set the open-weights quality bar after Stable Diffusion's momentum stalled
- [Gemma](./gemma.md) — The 2024 Gemma 1 and Gemma 2 open-weight checkpoints (2B-27B, 8K context, text-only) that precede Gemma 3 and Gemma 4
- [Gemma 3](./gemma-3.md) — Google open model family with efficient text and multimodal variants for local and hosted use
- [GLM-4 / GLM-4.5](./glm-4.md) — Zhipu AI's open-weights model family unifying reasoning, coding, and agentic capability, with MoE flagships and strong small dense variants
- [GLM-5](./glm-5.md) — Z.ai's open-weight GLM-5 series for long-horizon agentic coding, with 1M-token context and sparse-attention IndexShare
- [GLM-OCR](./glm-ocr.md) — Compact 0.9B multimodal OCR model from Z.ai (Zhipu) for complex document understanding, built on GLM-V
- [gpt-oss](./gpt-oss.md) — OpenAI open-weight language models for reasoning, agentic tasks, and developer applications
- [GPT-SoVITS](./gpt-sovits.md) — Few-shot voice cloning and TTS toolkit that clones a voice from ~1 minute of audio, with WebUI for data prep, training, and inference
- [Grounding DINO](./grounding-dino.md) — An open-set object detector that localizes arbitrary objects from free-text prompts by fusing language and vision in a DINO-style detection transformer
- [Haru](./haru.md) — Low-latency multilingual full-duplex spoken dialogue model that listens and speaks simultaneously
- [sentence-transformers](./huggingface-sentence-transformers.md) — Wraps hundreds of embedding, cross-encoder, and sparse retrieval checkpoints behind one encode API
- [Hunyuan3D-2](./hunyuan3d-2.md) — Tencent's open model for generating high-resolution textured 3D assets from images or text using a two-stage shape-then-texture diffusion pipeline
- [HunyuanVideo](./hunyuanvideo.md) — Tencent's large open text-to-video generation model with a diffusion-transformer backbone and a 3D VAE, targeting cinematic-quality clips
- [Hy4](./hy4.md) — Tencent Hy's 770B-A49B multimodal MoE with Gated DeepSeek Sparse Attention, a 1M-token context, and a built-in DFly2 speculative drafter
- [Hy4.1 Flash](./hy4-1-flash.md) — Tencent Hy's 220B-A12B multimodal MoE with 1M context, LatentMoE, Engram n-grams and a DFly2.1 speculative drafter
- [Hydra 1 Flash](./hydra-1-flash.md) — Perplexity's 321B MoE research model post-trained with asynchronous multi-agent reinforcement learning for web research
- [IndexTTS](./index-tts.md) — An industrial-grade controllable zero-shot text-to-speech system from Bilibili, designed for efficient
- [InternLM](./internlm-internlm.md) — Shanghai AI Laboratory's bilingual model family, shipping InternLM, InternLM2, InternLM2.5, and InternLM3 weights alongside training and RLHF code
- [InternVideo](./internvideo.md) — Open-source family of video foundation models and datasets from OpenGVLab for video understanding, retrieval, and multimodal tasks
- [Janus](./janus.md) — DeepSeek's unified multimodal model that decouples visual understanding from generation, letting one model both interpret images and generate them
- [Kimi K2](./kimi-k2.md) — Moonshot AI's trillion-parameter open-weights MoE model optimized for agentic tool use and coding, with 32B active parameters
- [Kimi K3](./kimi-k3.md) — Moonshot's 2.8T-A104B native multimodal MoE with Kimi Delta Attention, Attention Residuals, and a 1M-token context
- [Kokoro TTS](./kokoro.md) — 82M-parameter open TTS that punches far above its size — Apache-2.0 weights, near-instant CPU-capable synthesis, and browser/edge deployment via ONNX
- [Llama 3.x](./llama-3.md) — Meta open-weight Llama 3 family for general, multilingual, code, and multimodal applications
- [LLaVA-OneVision-2](./llava-onevision-2.md) — Open 8B vision-language model releasing data, encoders, training code, checkpoints and logs for image, video and spatial tasks
- [LongCat-AudioDiT2](./longcat-audiodit2.md) — Meituan's open AR and NAR diffusion TTS family with unified DMD/NFT distillation and reinforcement-learning post-training
- [LTX-2](./ltx-2.md) — Lightricks' DiT-based synchronized audio-and-video foundation model, released with open weights, a Python package, LoRA training, and an API
- [LTX-Video](./ltx-video.md) — Lightricks' open DiT-based video-generation model optimized for real-time, high-resolution text-to-video and image-to-video synthesis on a single GPU
- [Magenta RealTime 2](./magenta-realtime.md) — Google Magenta open-weight model for real-time and offline live-music generation
- [MiniCPM-V](./minicpm-v.md) — Efficient open vision-language model series from OpenBMB that runs strong image/video/OCR understanding on-device, including phones
- [MiniCPM5](./minicpm5.md) — OpenBMB's on-device MiniCPM5 family: 15B-A2.5B sparse MoE, 2B and 1B dense models, plus the SALA million-token hybrid
- [MiniMax H3](./minimax-h3.md) — MiniMax's 33B omni-modal generative system for text, image, video, and audio understanding and stereo-audio video generation
- [MIRAGE](./mirage.md) — Family of streaming video models that decide on every frame whether to reply or stay silent
- [Mistral / Mixtral](./mistral-models.md) — Mistral open-weight model family including dense and mixture-of-experts language models
- [Mistral Multimodal Embed (Clipstral)](./mistral-multimodal-embed.md) — Open-weight 1.24B dual encoder that embeds images, videos, and multilingual text into one shared 1024-dimensional space
- [Mistral 5 NemoChonk Preview](./mistral5-nemochonk.md) — Mistral's preview vLLM fork and weights for Mistral 5 Nano (95B-A7B) and Flash (422B-A24B) with 1M-token context
- [MLX Audio](./mlx-audio.md) — Speech library for Apple Silicon built on MLX, providing text-to-speech, speech-to-text, and speech-to-speech inference optimized for on-device use
- [Moshi](./moshi.md) — Full-duplex speech-to-speech foundation model from Kyutai that listens and speaks simultaneously with low latency, no explicit ASR/TTS pipeline
- [MOSS-TTS](./moss-tts.md) — Open-source speech and sound generation model family for expressive, long-form, multi-speaker, and streaming audio
- [MOSS-TTS-Nano](./moss-tts-nano.md) — OpenMOSS's 0.1B multilingual TTS model for real-time CPU inference, voice cloning, and 48 kHz stereo output
- [MOSS-VL](./moss-vl.md) — Open-weight 11B model series for long-form and real-time video understanding built on a unified cross-attention architecture
- [MOVA](./mova.md) — An OpenMOSS generative model that denoises video and audio jointly through asymmetric towers joined by cross-attention
- [NeuTTS](./neutts.md) — Neuphonic's on-device TTS model family: the ~37M-parameter NeuTTS Mini 1 for nine languages, voice cloning, and Python, Swift, Android, and C runtimes
- [Isaac-GR00T](./nvidia-isaac-gr00t.md) — Generalist robot foundation model pairing a vision-language-action backbone with synthetic data in Isaac
- [Olmicro](./olmicro.md) — Ai2's fully open suite of five hybrid base language models from 275M to 2.7B parameters, with 1,707 released checkpoints
- [OLMo](./olmo.md) — AI2's fully-open language model family: weights, training data, code, and checkpoints all released — the reference for reproducible LLM science
- [Omnilingual ASR](./omnilingual-asr.md) — Meta's speech recognition family covering more than 1,600 languages, including zero-shot adaptation to languages with few paired examples
- [Open-Sora](./open-sora.md) — Open-source text/image-to-video generation model and training pipeline from HPC-AI Tech, aiming for an accessible reproduction of Sora-style video synthesis
- [OpenEmbed](./openembed.md) — UCSC's fully open multimodal embedding family (0.8B to 9B) with 51M curated training pairs and open post-training recipes
- [PhoneGo (formerly OpenPhone)](./openphone.md) — HKUDS phone-use agent: the PhoneGo Android app, OpenPhone model/dataset, and PhoneCLI command layer for mobile agents
- [OpenVoice](./openvoice.md) — An instant voice-cloning model from MIT and MyShell that separates tone color from a base speaker, enabling cross-lingual cloning and style control
- [Phi-4](./phi-4.md) — Microsoft small language model family optimized for efficient reasoning and local-friendly deployment
- [Phi Cookbook](./phi-cookbook.md) — Microsoft's Phi course: inference, quantization and fine-tuning recipes for the Phi family across ONNX, MLX, Ollama, NIM and mobile
- [Qwen](./qwen.md) — Alibaba's current open-weight flagship line (Qwen3.5, Qwen3.6, Qwen3.8) — hybrid gated-attention/MoE models with native vision and tunable reasoning depth
- [Qwen 2.5 / QwQ](./qwen-2-5.md) — Alibaba Qwen open-weight family spanning small, large, coding, math, and reasoning models
- [Qwen-AgentWorld](./qwen-agentworld.md) — Qwen's 35B-A3B language world model that simulates seven agent environments and predicts next states for agent training
- [Qwen3-Omni](./qwen3-omni.md) — Qwen's end-to-end omni-modal model family that accepts text, images, audio, and video and can return text plus streaming speech
- [Qwen3-TTS](./qwen3-tts.md) — Alibaba's open-source TTS series for expressive speech synthesis, voice cloning, and voice design across ten languages
- [Qwen3-VL](./qwen3-vl.md) — Alibaba's open vision-language model family — image, video, and document understanding with strong OCR and GUI-grounding across sizes from edge to flagship
- [Qwen4](./qwen4.md) — Alibaba's Qwen4 open-weight hybrid-attention MoE family, led by the 35B-A3B multimodal model and the Qwen3.8-Flash-Next preview
- [RF-DETR](./rf-detr.md) — Roboflow real-time DETR architecture for object detection, instance segmentation, and preview keypoint detection
- [SAM 3D Objects](./sam-3d-objects.md) — Meta's foundation model for reconstructing object shape, texture, and layout in 3D from a single masked image
- [SAM-Audio](./sam-audio.md) — Meta's promptable audio foundation model for isolating sounds from mixtures with text, visual, or temporal prompts
- [SAM 2 (Segment Anything Model 2)](./sam2.md) — Meta's promptable segmentation foundation model unified across images and video — click/box prompts yield masks tracked through time via streaming memory
- [SAM 3](./sam3.md) — Meta's unified promptable segmentation model for images and video, adding open-vocabulary text and exemplar prompts and SAM 3.1 tracking
- [SANA](./sana.md) — NVlabs family of efficient generative models and training/inference engines for image, video, world modeling, and robotics
- [Segment Anything (SAM)](./segment-anything.md) — Meta's promptable segmentation foundation model that produces high-quality object masks from point, box, or text-free prompts, with zero-shot generalization
- [SenseNova-Decision 4B](./sensenova-decision-4b.md) — SenseTime's 4B multimodal decision model returning structured probabilities, scores, boxes and event spans instead of free text
- [SenseNova-Loop-9B](./sensenova-loop.md) — SenseTime's 9B looped multimodal decoder that reuses middle layers, expands 32 layers to 56 executions, and supports 512K context
- [SenseNova-Vision](./sensenova-vision.md) — Open multimodal model that treats vision tasks as unified text and image generation across understanding and geometry
- [SenseVoice](./sensevoice.md) — A non-autoregressive multilingual speech-understanding model from Alibaba that jointly does ASR, spoken-language identification, emotion recognition
- [Sophon-Realtime](./sophon-realtime.md) — Open full-duplex 29B voice model that reasons in parallel while speaking, with voice cloning and one-GPU deployment
- [Stability AI Generative Models](./stability-generative-models.md) — Stability AI's official repository for its generative image models including SDXL and Stable Diffusion 3, with training, sampling, and model definitions
- [ColBERT](./stanford-futuredata-colbert.md) — Late-interaction retrieval model that embeds every token separately and scores query-document pairs with a MaxSim pass at query time
- [StyleTTS 2](./styletts2.md) — A text-to-speech model that reaches human-level naturalness using style diffusion and adversarial training with large speech language models as discriminators
- [Superintelligence 1](./superintelligence-1.md) — 72.9M-parameter decoder reasoning model trained on 20B tokens with Block AttnRes and budget-aware RL
- [Theta](./theta.md) — Weight-space foundation model that encodes neural-network weights into a latent space and decodes them back into functional models
- [TinyASR](./tinyasr.md) — Lightweight multilingual ASR library and INT4 model collection for on-device, mobile, desktop, and WebAssembly speech recognition
- [TranslateGemma](./translategemma.md) — Open translation model family built on Gemma 3 supporting 55 languages efficiently
- [TRELLIS.2](./trellis-2.md) — Microsoft's 4B image-to-3D generative model using a field-free sparse-voxel representation and physically based materials
- [UniLM](./unilm.md) — Microsoft's large research repository of self-supervised pretrained models across languages, tasks, and modalities, including BEiT, LayoutLM, WavLM, and TrOCR
- [VAR (Visual Autoregressive)](./visual-autoregressive.md) — A NeurIPS 2024 best-paper image-generation model that reframes autoregression as next-scale prediction, outperforming diffusion on quality and speed at scale
- [VoxCPM](./voxcpm.md) — A tokenizer-free text-to-speech model that generates speech in a continuous acoustic space for multilingual synthesis, creative voice design
- [WeMM-Embedding](./wemm-embedding.md) — Tencent WeChat Vision's omnimodal embedding family (0.9B to 35B-A3B) mapping text, images, documents, audio, and video into one vector space
- [WePocketModel (WePM)](./wepocketmodel.md) — Tencent WeChat Vision's 2B and 4B compact multimodal models combining embedding, generation, and decision in one shared backbone
- [Whisper](./whisper.md) — OpenAI's open-source speech recognition model: robust multilingual transcription and translation trained on 680k hours of audio
- [Yi](./yi.md) — 01.AI open model family with bilingual and long-context variants from small to mid-large sizes
- [ZONOS3-Small](./zonos3-small.md) — Zyphra's 61B-A3.9B audio MoE for speech generation, ASR, audio QA, and sound generation with 2x-8x audio context compression
