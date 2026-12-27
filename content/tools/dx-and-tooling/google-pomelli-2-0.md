---
id: google-pomelli-2-0
name: "Google Pomelli"
type: tool
job:
  - prototyping
description: Google Labs AI marketing tool that turns a website's brand identity into on-brand social posts, product photos, short videos and websites
url: https://labs.google.com/pomelli/about
cost_model: freemium
pricing_detail: "Free during the Google Labs experimental phase; users can create several hundred image and video generations"
tags:
  - llm
  - multimodal
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "No charge currently; several hundred image and video generations (limits may change)"
self_hostable: false
open_source: false
source_url: null
docs_url: "https://support.google.com/labs/answer/16715058"
github_url: null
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
  - You run a small business with a website and need on-brand social posts, product photos, short promo videos, a brand book or a simple site without a design team
  - You want to try Google Labs' agentic marketing workflow at no cost before buying a marketing suite
avoid_when:
  - You need a reproducible programmatic API or a self-hosted marketing pipeline — Pomelli is a hosted Google Labs experiment
  - You need languages other than English or coverage outside supported countries — Pomelli is English-only and region-limited
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: corrected the entry to the live product. Pomelli is a free Google Labs/DeepMind AI marketing tool (labs.google.com/pomelli/about), not a dataset tool; English-only, region-limited, experimental. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Free Google Labs marketing experiment; useful for SMB content drafts, but experimental, English-only and region-limited
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a structured-output tool
---

## Overview

Pomelli is a free AI marketing experiment from Google Labs, built with Google DeepMind, for small and medium-sized businesses. It scans a business website to learn the brand's colours, fonts, voice and imagery, then uses Google's generative image and video models to draft on-brand campaign assets: social posts, product photos, short promotional videos, brand books and simple websites. Brand profiles and generated assets live in server-side storage under Google's terms, and the product exposes no public API for automation. It launched in public beta on 28 October 2025 in four countries, expanded to Europe in April 2026, and added agentic capabilities in May 2026 plus promo-video formats in December 2026. The product is a standalone web app at labs.google.com/pomelli, is English-only, requires a Google account and is limited to supported countries and ages 18+. The catalogue ID keeps the older `google-pomelli-2-0` slug; the live product is named Pomelli.

## Why It's in the Arsenal

The job is content production for businesses that have no design or marketing team: turn a real website into a consistent brand profile and then into usable campaign assets. Pomelli is free during its experimental phase and builds the brand profile automatically, which makes it a practical first draft for small shops and internal marketing teams. It is not an AI-engineering API or a data tool — it is a hosted creative assistant — so it belongs in the prototyping set as a content-generation option, not as a pipeline component.

## Key Features

- Automatic Business Profile / "Business DNA" built from a website, uploaded documents and photos, or chat with the Pomelli Agent
- Campaign ideas and on-brand social posts for Instagram, TikTok, Facebook, YouTube, LinkedIn and other channels
- Photoshoot product imagery generated from simple product photos using Nano Banana image generation
- Short promo videos from photos or phone clips, with brand-styled text, music and captions
- Brand books with custom colours, fonts and images, plus simple website generation
- Free during the experimental phase, with caps of several hundred image and video generations

## Architecture / How It Works

Pomelli is a hosted Google Labs web application. A brand-analysis step reads the business website (or supplied material) and stores a brand profile; an ideation step proposes campaign ideas from that profile; a creation step uses Google's generative image and video models to produce editable assets, which the user can download and reuse. The Pomelli Agent can build the brand profile conversationally and then drive the same three-step workflow. All processing and storage happen server-side under Google's terms, so the product is neither open-source nor self-hostable.

## Getting Started

Sign in with a Google account at https://labs.google.com/pomelli/about and enter a business website to build the brand profile. Brand analysis can take several minutes; then choose a campaign idea or prompt, edit assets, and download them. Check the Google Labs help page for country availability and current usage caps.

## Use Cases

1. **Small-business social content**: generate a month of on-brand post drafts from an existing website without hiring a designer.
2. **Product photography**: turn phone photos of products into studio or lifestyle imagery for a shop or marketplace listing.
3. **Short promo videos**: create vertical promotional clips from product photos or raw phone footage.
4. **Brand kit and landing page**: have the Pomelli Agent assemble a brand book and a simple website for a new venture.

## Strengths

- Free to use during the Google Labs experiment, with no procurement step.
- The brand-profile mechanism keeps generated assets consistent with the website's actual colours, fonts and voice.
- Broad output formats in one workflow: posts, images, videos, brand books and websites.
- Backed by Google Labs and Google DeepMind models rather than a small unknown vendor.

## Limitations / When NOT to Use

- **Lab status**: Google carries the "experiment" label on Pomelli, so features, quotas and country availability can be withdrawn with little notice and no service-level commitment.
- **Manual export only**: there is no webhook, batch endpoint or developer interface, so assets must be downloaded by hand and cannot be wired into an automated campaign pipeline.
- **Language and geography**: the interface and generated copy work only in English, and sign-up is gated to a list of supported countries for users aged 18 or over.
- **Generation quotas**: the no-cost tier caps output at several hundred images and videos, which is enough to test concepts but not for ongoing production volume.
- **Human review still required**: outputs read as drafts and can carry brand, legal or factual mistakes, so a person must approve copy and imagery before publishing.

## Integration Patterns

Use Pomelli upstream of your publishing tools: generate and download approved assets, then upload them to social schedulers, a CMS or a storefront. Keep the source brand material and final exports in your own storage because the product is a Google-hosted experiment. For engineering workflows that need image or video generation inside a pipeline, evaluate the Gemini API separately; Pomelli exposes no API surface.

## Resources

- [Pomelli by Google Labs](https://labs.google.com/pomelli/about)
- [Get started with Pomelli — Google Labs Help](https://support.google.com/labs/answer/16715058)
- [Launch post — Google Blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli)
- [Agentic capabilities update — Google Blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli-agentic-capabilities)
- [Promo video update — Google Blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/pomelli-features-update)

## Buzz & Reception

- Launched in public beta on 28 October 2025 and expanded to Europe in April 2026; Google added Photoshoot, the Pomelli Agent, Brand books, Websites and short promo videos through 2026.
- Reviewed in December 2026 as a strong free first draft for small shops, with English-only and experimental status as the main caveats.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via Google Labs and Google blog posts._
