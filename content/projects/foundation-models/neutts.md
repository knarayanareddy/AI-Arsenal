---
id: neutts
name: "NeuTTS"
version_tracked: "2026-12"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "Neuphonic's on-device TTS model family: the ~37M-parameter NeuTTS Mini 1 for nine languages, voice cloning, and Python, Swift, Android, and C runtimes"
github_url: "https://github.com/neuphonic/neutts"
license: "NeuTTS Open License 1.1"
primary_language: "C++"
org_or_maintainer: "Neuphonic"
tags: [voice, local, streaming, efficiency, inference]
maturity: beta
cost_model: open-source
github_stars: 6747
github_stars_last_30d: 80
trending_score: 36
last_commit: "2026-12-25"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/neuphonic/neutts-mini-1"
model_sizes: ["NeuTTS Mini 1 (~37M)", "NeuTTS-Air", "NeuTTS-Nano"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Small on-device speech model with early audio streaming, nine-language text normalization, word timings, and voice cloning from a few seconds of reference audio."
best_for:
  - "You need speech in a mobile, desktop, or embedded app without PyTorch or a GPU; the Python path installs with numpy, soundfile, and huggingface_hub and streams audio early."
  - "You need a tiny TTS model with nine languages, built-in voices, word timings, and on-device voice cloning under a small memory budget."
avoid_if:
  - "You need an OSI-approved permissive licence; NeuTTS Mini 1 uses the NeuTTS Open License 1.1, so review its terms before commercial redistribution."
  - "You need maximum voice quality or coverage beyond nine languages; a larger TTS model or a hosted service fits those cases."
alternatives: [kokoro, chatterbox, moss-tts]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, license and Hugging Face card. Independent: Sonic Field benchmark (https://sonicfield.org/benchmarks/models/neutts-mini-1) measured 1.77% English WER, 33x real-time and 186 ms median latency; Tokenstrom fact-check notes the No. 1 rank is the nine-language average. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

NeuTTS is Neuphonic's family of small speech models designed to run on phones, laptops, and servers. The current model, NeuTTS Mini 1, has about 37M speech-model parameters, speaks nine languages, ships 22 built-in voices, clones a voice from a few seconds of audio, and streams audio while text is still being generated. Runtimes exist for Python, Swift, Android, and C.

## Why it's in the Arsenal

- NeuTTS Mini 1 is an 80 MB download and the Python path needs no PyTorch or GPU, which makes on-device TTS practical in apps that cannot afford a large model.
- Streamed first-audio latency and word timings are exposed as part of the interface, covering captions and playback highlighting as well as synthesis.
- The project supports voice cloning on device and publishes a detailed memory and latency comparison against Kokoro-82M and Phonon 40M.

## Architecture

NeuTTS Mini 1 pairs a small speech model with a separate audio decoder; the README lists the released decoder at roughly 10.7M parameters. The model uses text normalization for numbers, dates, times, and prices in all nine supported languages, and emits audio in chunks so playback starts before the full sentence is produced. Word timings are generated alongside the waveform, and raw text completion and voice cloning are handled by the same inference stack.

## Ecosystem Position

NeuTTS competes with Kokoro and Chatterbox in the small open TTS tier and with MOSS-TTS-Nano on CPU portability. Compared with Kokoro, it adds nine-language normalization, voice cloning, streaming, and word timings; compared with Chatterbox, it is much smaller and avoids a PyTorch dependency in the default Python install. It is complementary to mobile and embedded apps that need a permissively runnable local voice stack with a commercial licence review.

## Getting Started

```bash
pip install neutts
```

```python
from neutts import NeuTTSMini
import soundfile as sf

tts = NeuTTSMini()
sf.write("hello.wav", tts.infer("Hello from my own computer."), tts.sample_rate)
```

The default install runs Mini 1 without PyTorch or a GPU. The first run asks for a Hugging Face token and downloads the model; Japanese also downloads an extra dictionary unless you point the runtime at a local folder.

## Key Use Cases

1. **Mobile and desktop app speech**: embed TTS in an iOS, Android, macOS, Windows, or Linux app through the Swift, Android, C, or Python runtime.
2. **Read-aloud and captions**: use word timings to highlight text while streamed audio plays.
3. **Low-resource voice interfaces**: synthesize speech on CPU-only hardware where a GPU TTS stack is not viable.

## Strengths

- Small footprint: about 37M speech parameters, an 80 MB download, and no PyTorch requirement for the default Python runtime.
- Nine-language coverage with built-in pronunciation rules for numbers, dates, times, and prices.
- The README reports median measurements over 43 Android phones: 47 ms to first speech, a 0.095 real-time factor, and 206 MB peak memory for NeuTTS Mini 1.
- The project also publishes Swift, Android, and C runtimes rather than only a Python library.

## Limitations

- NeuTTS Mini 1 uses the NeuTTS Open License 1.1, not an OSI-approved licence; confirm that your distribution is allowed before shipping it.
- The README's leaderboard and benchmark numbers are project-reported, and some Android measurements used an earlier decoder; rerun them on your target devices.
- Voice quality and language coverage are limited relative to larger models such as Chatterbox or hosted TTS; nine languages are supported, with Japanese requiring an additional dictionary.

## Relation to the Arsenal

NeuTTS is the on-device member of the voice-audio foundation-model group, alongside Kokoro, Chatterbox, and MOSS-TTS-Nano. Choose it for small footprint, nine-language support, streaming, and voice cloning; choose Kokoro for an Apache-2.0 English-focused stack; choose Chatterbox or MOSS-TTS when speech quality outweighs model size.

## Resources

- [GitHub repository](https://github.com/neuphonic/neutts)
- [NeuTTS Mini 1 weights](https://huggingface.co/neuphonic/neutts-mini-1)
- [Open TTS leaderboard](https://huggingface.co/spaces/hf-audio/open_tts_leaderboard?model=neuphonic/neutts-mini-1)
- [Licence](https://github.com/neuphonic/neutts/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
