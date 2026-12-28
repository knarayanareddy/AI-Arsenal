---
id: tinyasr
name: "TinyASR"
version_tracked: "2026-12"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "Lightweight multilingual ASR library and INT4 model collection for on-device, mobile, desktop, and WebAssembly speech recognition"
github_url: "https://github.com/dkaraush/tinyasr"
license: "GPL-3.0"
primary_language: "Rust"
org_or_maintainer: "dkaraush / TelegramMessenger"
tags: [voice, local, streaming, efficiency, inference]
maturity: beta
cost_model: open-source
github_stars: 2904
github_stars_last_30d: 2298
trending_score: 70
last_commit: "2026-12-23"
docs_url: null
demo_url: "https://dkaraush.github.io/tinyasr/web/"
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/TelegramMessenger/TinyASR"
model_sizes: ["INT4 models (30-38 MiB each)", "tinylid (~4 MiB)"]
supports_quantization: true
supported_formats: ["INT4"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Tiny INT4 speech recognition stack for 75 languages that runs in mobile apps, native libraries, and WebAssembly with streaming and second-pass decoding."
best_for:
  - "You need multilingual speech recognition on phones, desktops, or browsers with a 30–38 MiB INT4 model and no GPU."
  - "You want live streaming transcription plus a higher-accuracy second pass over finished recordings from one C-ABI library with Rust and WebAssembly bindings."
avoid_if:
  - "You need a permissive licence for a closed-source app; TinyASR and its models are GPL-3.0-or-later, so distributing them triggers source-release obligations."
  - "You need maximum accuracy on hard accents or noisy audio; TinyASR optimizes footprint and speed, and cloud ASR models will be stronger on difficult recordings."
alternatives: [whisper, sensevoice, omnilingual-asr]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (606 stars, pushed 2026-12-23, GPL-3.0), README: 75 languages, INT4 30-38 MiB, WebAssembly. Independent: Mictoo 37-recording benchmark (https://mictoo.com/blog/tinyasr-vs-whisper) found near Whisper large-v3 on clear speech but weaker for English/German/Spanish/French. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

TinyASR is a lightweight speech recognition library and a collection of INT4 models for 75 languages and script variants. It targets phones, desktops, and browsers, with native Rust and C-ABI builds plus a WebAssembly path. Each model is about 30–38 MiB compressed and about 40–46 MB in RAM, and the stack supports live streaming as well as a more accurate second pass over completed recordings.

## Why it's in the Arsenal

- Running ASR in a mobile app or browser usually means giving up language coverage or accuracy to fit a model; TinyASR fits 75 languages into INT4 files small enough to ship with an app.
- It combines streaming transcription, punctuation, capitalization, word timestamps, VAD, and end-of-turn detection, so it covers the utility layer around recognition.
- A 4 MiB spoken-language identification model, tinylid, is included and uses Silero VAD to ignore music, noise, and silence.

## Architecture

TinyASR is a multi-threaded Rust library with SIMD kernels for ARM (i8mm, dotprod, NEON), x86_64 (AVX-512 VNNI, AVX-VNNI, AVX2, AVX), and WebAssembly (SIMD128, Relaxed SIMD). The models keep INT4 weights quantized in memory and use a sliding window for chunked file transcription. A live streaming pass updates the open sentence in real time, while a full-context second pass with beam size 4 reprocesses finished audio for higher accuracy at constant 2–3 MiB audio RAM.

## Ecosystem Position

TinyASR overlaps with Whisper, SenseVoice, and Omnilingual ASR on multilingual recognition, but competes on footprint and browser/mobile execution rather than raw accuracy. Compared with Whisper, it ships much smaller INT4 models and a Rust/C ABI; compared with Omnilingual ASR's 1,600-language coverage, it covers 75 languages with a practical on-device size. It is complementary to Silero VAD, which it bundles, and to mobile or WebAssembly applications that cannot call a hosted ASR API.

## Getting Started

```bash
cargo build --release --features c-api
# Produces target/release/libtinyasr.a with headers in include/tinyasr.h
# and include/tinylid.h for spoken-language identification.
```

Use the C API from C, C++, Swift, Kotlin, or a WebAssembly wrapper, or call the Rust crate directly. The project page hosts a live WebAssembly demo, and the HF repository distributes the model files.

## Key Use Cases

1. **Offline mobile dictation**: ship a small multilingual recognizer with a 30–38 MiB model and no network dependency.
2. **Browser transcription**: run the WebAssembly build for live captions or recorded-file transcription without uploading audio.
3. **Long-recording cleanup**: use the streaming pass for live feedback and the second pass over the finished audio for a more accurate transcript with punctuation and timestamps.

## Strengths

- Very small models (30–38 MiB) covering 75 languages, with zero third-party runtime dependencies beyond the built native library.
- The project reports about 48x realtime on a Samsung Galaxy Z Fold7, about 155x on an Apple M5 Pro with four threads, and about 65x for single-threaded WebAssembly on an M5 Pro.
- Includes punctuation, capitalization, word timestamps, paragraph splitting, VAD, end-of-turn detection, and spoken-language ID in one stack.

## Limitations

- The library and model files are GPL-3.0-or-later; shipping them in a proprietary app requires releasing the app's source or negotiating other terms.
- The README benchmarks are project-run on selected devices and datasets; performance and accuracy will differ on your microphones and languages.
- INT4 quantisation trades accuracy for size, and English or major-language results are stronger than many of the 75 supported languages.

## Relation to the Arsenal

TinyASR sits beside Whisper, SenseVoice, and Omnilingual ASR in the voice foundation-model group. Use it for mobile, browser, or embedded recognition where size matters; use Whisper for a mature Python ecosystem, SenseVoice for high-accuracy multilingual transcription with richer audio understanding, and Omnilingual ASR when coverage above 1,000 languages is required.

## Resources

- [GitHub repository](https://github.com/dkaraush/tinyasr)
- [Model weights](https://huggingface.co/TelegramMessenger/TinyASR)
- [Live WebAssembly demo](https://dkaraush.github.io/tinyasr/web/)
- [Full benchmark table](https://dkaraush.github.io/tinyasr/benchmark.html)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
