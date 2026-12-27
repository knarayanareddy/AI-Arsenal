---
id: vaani
name: Vaani
type: tool
job:
  - structured-output
description: Open-source macOS dictation app with a global hotkey, AI formatting and a choice of cloud or on-device transcription
url: https://github.com/Onkarj012/Vaani
cost_model: open-source
pricing_detail: MIT open source; free (local whisper.cpp offline, or bring your own API keys for cloud STT)
tags:
  - structured-output
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: Fully free and open source; cloud STT providers are billed by your own API key
self_hostable: true
open_source: true
source_url: https://github.com/Onkarj012/Vaani
docs_url: https://github.com/Onkarj012/Vaani#readme
github_url: https://github.com/Onkarj012/Vaani
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
best_when:
  - You want fast, private, macOS-native dictation with AI-assisted formatting and editing
  - You need a local-first dictation tool rather than a cloud-only transcription service
avoid_when:
  - You're not on macOS
  - You need a cross-platform or open-source dictation solution
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: vaani.app now shows 'Coming Soon'; the linked product is the MIT-licensed Onkarj012/Vaani macOS dictation app (TypeScript, last push 2026-12-25), offering cloud STT providers or local whisper.cpp. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Open-source macOS dictation app; compare against Wispr Flow and MacWhisper
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a structured-output tool
---

## Overview

Vaani is an MIT-licensed, open-source macOS dictation app: press a global hotkey, speak, and the text appears at the cursor in any app. It supports cloud speech-to-text providers (Groq, OpenAI, Deepgram, Anthropic, OpenRouter) through their provider API endpoints with your own keys, or fully local transcription via whisper.cpp, then applies an AI formatting pass using a language model. The official site, vaani.app, showed "Coming Soon" on 2026-12-27; the GitHub repository is the working product surface.

## Why It's in the Arsenal

Vaani is tracked as an open-source, local-first dictation option to compare against Wispr Flow and MacWhisper: it fits when macOS-native dictation with a choice of offline transcription or bring-your-own-key cloud models matters, and it is not a fit if you need Windows, Linux, or a long-established vendor. See Strengths / Limitations before adopting it.

## Key Features

- MIT-licensed, self-hostable macOS app with a global hotkey
- Choice of cloud STT providers (your own API keys) or local whisper.cpp offline
- AI formatting pass over the transcribed text; no subscription or telemetry claimed
- macOS-only; small project with a single maintainer

## Architecture / How It Works

A hotkey starts capture in the macOS app; audio goes either to the configured cloud STT provider or to local whisper.cpp, and the transcript then passes through an AI formatting step (punctuation, structure, light editing) before insertion at the cursor. Cloud mode sends audio to the chosen provider with your key; offline mode keeps it on the Mac but needs a local whisper.cpp setup.

## Getting Started

```bash
# Download a release and grant the macOS permissions it asks for:
# https://github.com/Onkarj012/Vaani/releases
```

## Use Cases

1. **Dictating into any macOS app**: use the global hotkey to speak text into an editor, terminal, chat or ticket field, with AI formatting applied before insertion.
2. **Offline vs cloud trade-off**: choose local whisper.cpp when audio must stay on the Mac, or a cloud STT provider with your own key when you want a hosted model.
3. **Validating the choice**: compare Vaani against Wispr Flow and MacWhisper on the same dictation tasks and note which transcript and latency you prefer before standardising.

## Strengths

- MIT-licensed and self-hostable: the code is public instead of a closed binary, so the transcription and formatting paths can be audited.
- Two deployment modes in one app: cloud providers with your own API keys, or local whisper.cpp for offline dictation.
- No subscription or telemetry is claimed by the project, unlike several freemium dictation apps.
- What this entry cannot give you is measured accuracy: test Vaani on your own voice, accents and vocabulary before relying on it daily.

## Limitations / When NOT to Use

- macOS only; there is no Windows or Linux client.
- Small project: two GitHub stars and a single maintainer as of 2026-12-27, so long-term support is not guaranteed.
- Cloud mode sends audio to third-party STT providers and needs your own API keys; offline mode depends on a local whisper.cpp setup.

## Integration Patterns

Vaani integrates at the OS input layer: it inserts formatted text into whatever macOS app has focus, so it composes with any editor or text field system-wide but offers no documented API or cross-platform client. Integration is local and implicit — it behaves like a smarter keyboard, not a component you wire into a pipeline.

## Resources

- [GitHub — Onkarj012/Vaani](https://github.com/Onkarj012/Vaani)
- [vaani.app](https://vaani.app) (showed "Coming Soon" on 2026-12-27)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer_
