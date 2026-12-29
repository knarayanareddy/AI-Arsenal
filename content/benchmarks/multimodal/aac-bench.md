---
id: "aac-bench"
title: "AAC-Bench"
entry_type: benchmark
category: multimodal
modality:
  - audio
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether voice agents use the surrounding acoustic scene, rather than only the spoken request, to choose an appropriate response policy; the benchmark scores Audio as Context decisions across 2,254 clips."
metrics:
  - name: "AAC-F1"
    direction: higher
    notes: "Headline leaderboard metric over the five response-policy decisions; invalid or missing answers count as wrong."
  - name: "precision"
    direction: higher
    notes: "Precision of the policy decision for the evaluated condition."
  - name: "recall"
    direction: higher
    notes: "Recall of the policy decision for the evaluated condition."
  - name: "false alarm rate (FAR)"
    direction: lower
    notes: "Rate of raising an alarm when the scene does not require it."
protocol:
  dataset: "AAC-Bench: 2,254 16 kHz mono clips with scene labels and five response-policy levels; 523 clips also have human listening labels from 19 annotators."
  dataset_url: "https://huggingface.co/datasets/ML4USpeech/AAC-Bench"
  evaluation_setup: "Each clip contains a spoken request inside an acoustic scene with a required response policy. Run the supplied runner under the audio-conditioned and text-only conditions, then score responses with evaluate.py; report AAC-F1, precision, recall, false-alarm rate, and exact match per condition, including separate numbers for the 523 human-labelled clips."
  version: "AAC-Bench release accepted to Findings of AAMAS 2027 (arXiv:2612.40235, posted 2026-12-24)"
leaderboards:
  - name: "AAC-Bench project page and leaderboard"
    url: "https://hieugiaosu.github.io/AAC-Bench/"
    last_checked: "2026-12-28"
known_issues:
  - "Only 523 of the 2,254 clips have human listening labels, so training and claims about human agreement should be read on that labelled subset and not treated as full-set ground truth."
  - "Clips are built from scenario recipes and mixed room acoustics rather than recorded as a random field sample; results may not transfer to unseen microphones, languages, or room conditions."
  - "The benchmark measures whether audio context changes a policy decision, not transcription quality or conversational naturalness; a model can score well without being a good voice assistant."
  - "The clips, prompts, and leaderboard are public, so models exposed to the dataset during training may show inflated scores; report the evaluation date and prompt version."
recommended_usage:
  - "Report the audio-context condition and the text-only condition separately; the gap between them is the main diagnostic for whether a model actually uses scene audio."
  - "Read AAC-F1 together with precision, recall, and false-alarm rate so a model that always triggers alarms does not look good on one aggregate."
  - "Score the 523 human-labelled clips as a calibration slice and report disagreement with the majority human policy."
  - "Use the fixed runner and model settings in the repository when comparing systems, and record any change to prompts, audio encoding, or generation parameters."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: project site hieugiaosu.github.io/AAC-Bench, GitHub hieugiaosu/AAC-Bench, HF dataset ML4USpeech/AAC-Bench, arXiv:2612.40235 (posted 2026-12-24; AAMAS 2027 Findings). README commands and dataset details fetched. No hands-on run."
tags:
  - voice
  - multimodal
  - agents
  - evaluation
  - benchmark
---

## Overview

AAC-Bench asks a different question from most voice benchmarks: not whether a model can transcribe or answer a spoken request, but whether it notices the surrounding acoustic scene and adapts its policy accordingly. Posted on 2026-12-24 and accepted to Findings of AAMAS 2027, it packages 2,254 16 kHz clips around scenarios such as a doorbell, a sleeping baby, an already-answered question, or a fire alarm. The paper reports that audio-context performance drops when models must hear the scene rather than read it.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model chooses the right response policy from a spoken request plus acoustic scene, using AAC-F1 and per-condition precision, recall, false-alarm rate, and exact match.
- **Does not measure:** word-error rate, speaker identity, speech emotion, streaming latency, dialogue naturalness, or long multi-turn memory; the benchmark is a perception-to-policy test, not a full voice-agent evaluation.

## Dataset & Protocol

The corpus contains 2,254 clips with a five-level policy label determined by the scene, plus 523 clips with answers from 19 human listeners. The README lists four conditions: audio input, labelled clip subset, all clips, and text-only controls. Audio data is downloaded from Hugging Face and can be regenerated from recipes; the runner writes per-model results and evaluate.py computes the headline metrics.

- **Dataset:** AAC-Bench: 2,254 16 kHz mono clips with scene labels and five response-policy levels; 523 clips also have human listening labels from 19 annotators.
- **Dataset URL:** https://huggingface.co/datasets/ML4USpeech/AAC-Bench
- **Evaluation setup:** Each clip contains a spoken request inside an acoustic scene with a required response policy. Run the supplied runner under the audio-conditioned and text-only conditions, then score responses with evaluate.py; report AAC-F1, precision, recall, false-alarm rate, and exact match per condition, including separate numbers for the 523 human-labelled clips.
- **Version:** AAC-Bench release accepted to Findings of AAMAS 2027 (arXiv:2612.40235, posted 2026-12-24)

## Metrics

- **AAC-F1** — higher is better — Headline leaderboard metric over the five response-policy decisions; invalid or missing answers count as wrong.
- **precision** — higher is better — Precision of the policy decision for the evaluated condition.
- **recall** — higher is better — Recall of the policy decision for the evaluated condition.
- **false alarm rate (FAR)** — lower is better — Rate of raising an alarm when the scene does not require it.

AAC-F1 is the leaderboard number: a per-condition F1 over response-policy decisions, where invalid or missing answers count as wrong. Precision and recall show whether a system is over-triggering or under-triggering. False-alarm rate is lower-is-better and catches models that respond as if a hazard were present when the scene is benign. Exact match requires the full policy choice to match.

## How to Run

Download the dataset and install the benchmark dependencies, then run the local model runner and evaluate the saved outputs. The example below uses the model and endpoint pattern from the official README; replace the model name or base URL with your own served model.

```bash
git clone https://github.com/hieugiaosu/AAC-Bench.git
cd AAC-Bench
pip install huggingface_hub
bash scripts/download_data.sh
pip install -r requirements.txt
python -m aacbench.runner --model qwen3-omni-30b-a3b \
  --base-url http://127.0.0.1:8811/v1 --out results/qwen3-omni-30b-a3b
python evaluate.py results/qwen3-omni-30b-a3b
```

Use `bash scripts/download_data.sh text` when only labels and metadata are needed for scoring. The project page links the full leaderboard table and prompt definitions; keep the generated summary.json with the model outputs so every reported number has a traceable run.

## Known Issues, Leakage & Gaming Risks

- Only 523 of the 2,254 clips have human listening labels, so training and claims about human agreement should be read on that labelled subset and not treated as full-set ground truth.
- Clips are built from scenario recipes and mixed room acoustics rather than recorded as a random field sample; results may not transfer to unseen microphones, languages, or room conditions.
- The benchmark measures whether audio context changes a policy decision, not transcription quality or conversational naturalness; a model can score well without being a good voice assistant.
- The clips, prompts, and leaderboard are public, so models exposed to the dataset during training may show inflated scores; report the evaluation date and prompt version.

The benchmark is deliberately controlled, so a high score does not prove robustness in a noisy home or call-centre environment. Audio generation and mixing choices can also leave cues that differ from real recordings. Because the runner supports several model back ends, prompt format and audio tokenization can move scores as much as the model weights; pin those choices before comparing rows.

## How to Interpret Scores

- Compare the audio condition with the text-only scene description: the gap estimates how much the model gains from hearing context rather than reading a caption.
- Use false-alarm rate alongside AAC-F1; a system that flags every ambiguous scene can achieve high recall while being unusable for a benign request.
- Treat the 523 human-labelled clips as a calibration sample. If a model disagrees with the human majority on those clips, inspect the scene-audio mismatch instead of assuming the label parser is wrong.
- The customer-facing leaderboard is a dated snapshot. Re-run the fixed evaluation on your own model version and audio front end before adopting a row as evidence.

## Recommended Usage

- Report the audio-context condition and the text-only condition separately; the gap between them is the main diagnostic for whether a model actually uses scene audio.
- Read AAC-F1 together with precision, recall, and false-alarm rate so a model that always triggers alarms does not look good on one aggregate.
- Score the 523 human-labelled clips as a calibration slice and report disagreement with the majority human policy.
- Use the fixed runner and model settings in the repository when comparing systems, and record any change to prompts, audio encoding, or generation parameters.

Use AAC-Bench when selecting an audio-language model for proactive assistants, call triage, or smart-home agents where ambient sound should change the response. Pair it with an ASR or speech-quality benchmark when transcription accuracy matters, and add a field recording set from your own device and language mix before production deployment.

## Related Benchmarks

Existing audio benchmarks in the Arsenal focus on speech recognition or general audio understanding. AAC-Bench is closer to a decision-policy test than to a transcription test, so it complements ASR evaluations rather than replacing them; agent-safety benchmarks such as H²WA address a different conflict between helpfulness and harm.

## Relation to the Arsenal

AAC-Bench fills a gap in the multimodal and voice-agent evaluation lane: it tests acoustic context as an input to policy, which matters for proactive assistants and embodied audio agents. Use it with the catalog's voice and real-time agent guidance, and pair it with traces that record the chosen response policy and the audio scene label.

## Resources

- [Project page and leaderboard](https://hieugiaosu.github.io/AAC-Bench/)
- [GitHub repository](https://github.com/hieugiaosu/AAC-Bench)
- [Hugging Face dataset](https://huggingface.co/datasets/ML4USpeech/AAC-Bench)
- [Paper (arXiv:2612.40235)](https://arxiv.org/abs/2612.40235)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
