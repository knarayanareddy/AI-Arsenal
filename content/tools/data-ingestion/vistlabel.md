---
id: vistlabel
name: VISTLabel
type: tool
job:
  - data-labeling
description: "MIT-licensed local video instance segmentation, tracking, and labeling tool with SAM prompts, review queue, and YOLO or COCO export"
url: "https://github.com/It4innovations/VISTLabel"
cost_model: open-source
pricing_detail: "MIT open-source code; self-hosted; SAM checkpoints are downloaded separately under their own licenses."
tags:
  - data
  - vision
  - self-hosted
  - experimental
  - new-arrival
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "Open-source and local; real SAM backends need an NVIDIA CUDA GPU and separately licensed checkpoints; the fake backend supports UI review."
self_hostable: true
open_source: true
source_url: "https://github.com/It4innovations/VISTLabel"
docs_url: "https://github.com/It4innovations/VISTLabel/blob/main/docs/user-guide.md"
github_url: "https://github.com/It4innovations/VISTLabel"
alternatives:
  - fiftyone
  - label-studio
  - prodigy
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Local video labeling tool with SAM-assisted masks, resumable propagation, and YOLO/COCO export; a small new project with a single-account UI and no independent review yet."
status: active
phase: data-ingestion
audience:
  - research
  - prototype
best_when:
  - "You need to build instance-segmentation datasets from videos or mixed image and video folders on your own machine or lab GPU."
  - "You want SAM 2.1 or SAM 3 point prompts, resumable video propagation, review queues, and YOLO or COCO export without uploading footage."
avoid_when:
  - "You need multi-user teams with role-based access; VISTLabel currently has a single local account and a localhost session model."
  - "You do not have an NVIDIA CUDA GPU and need real SAM backends; only the limited fake backend works without one."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: github.com/It4innovations/VISTLabel README/LICENSE (MIT), ungh metadata (1 star, created 2026-11-09, last push 2026-12-22), releases v1.1.1 (2026-12-08), v1.2.0 (2026-12-16), v1.3.0 (2026-12-22). No install or annotation run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

VISTLabel is a local labeling tool for video instance segmentation, tracking, and dataset export from IT4Innovations at VSB-Technical University of Ostrava. A browser interface talks to a FastAPI backend, and users can outline objects with SAM prompts and a brush, propagate masks through a video, review doubtful frames, and export Ultralytics YOLO or COCO datasets. The project shipped v1.1.1 on 2026-12-08, v1.2.0 on 2026-12-16, and v1.3.0 on 2026-12-22.

## Why It's in the Arsenal

Video mask labeling is slow because the same object must be tracked across many frames. VISTLabel combines SAM point prompts, text search, automatic pre-annotation, chunked propagation, and a review queue in one local application. It fits the data-labeling job beside FiftyOne, Label Studio, and Prodigy, but focuses on video instance segmentation and exports training-ready YOLO and COCO datasets rather than general dataset management.

## Key Features

- Browser UI for Chrome and Firefox with no CDN assets and no network access at runtime.
- Projects from any mix of videos and images, with optional downscaling and frame thinning, or import of an existing COCO or YOLO dataset.
- SAM 2.1 and SAM 3 point prompts, SAM 3 text search, brush and eraser, merge, split, cut, and undo operations.
- Chunked, checkpointed video propagation that can pause, resume, and survive restarts.
- Review queue for doubtful frames, train/val/excluded splits, and export to Ultralytics YOLO or COCO as masks or boxes.
- A single local account with Argon2id password hashing and filesystem projects with atomic writes.

## Architecture / How It Works

The application is a FastAPI service that serves a browser UI and an API under `/api/v1`. Project state lives on the local filesystem rather than in a remote database. Model backends are optional: real SAM 2.1 or SAM 3 inference needs an NVIDIA GPU with a CUDA build of PyTorch and separately downloaded checkpoints, while a `fake` backend lets the UI run on macOS or CPU-only machines. Propagation is chunked and checkpointed so long videos can be resumed. The v1.3.0 release adds a class-based annotation workspace, mixed image/video projects with later additions, undo records for object merges, splits, and cuts, and a reworked add/number-key/object menu. The system checks GitHub once a day for a newer release, but the application itself does not fetch content at runtime.

## Getting Started

VISTLabel needs Python 3.11-3.13 and FFmpeg. Create a virtual environment, install the package, configure one account, and start the server:

```bash
git clone https://github.com/It4innovations/VISTLabel.git vistlabel
cd vistlabel
python3.12 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
cp config/app.example.yaml config/app.yaml
vistlabel auth set-password --username lab
vistlabel serve --host 127.0.0.1 --port 9080
```

Open `http://127.0.0.1:9080`. Real model backends need the GPU extra and steps from the README's "Optional: model backends" section. The user guide is also served inside the application under Help.

## Use Cases

1. **Lab video segmentation datasets**: label experimental video with SAM prompts and propagation, then export YOLO or COCO for model training.
2. **Pre-annotation review**: run automatic YOLO plus SAM pre-annotation, send doubtful frames to the review queue, and correct masks by hand.
3. **Privacy-sensitive footage**: annotate on a local workstation without uploading video to a hosted labeling service.

## Strengths

VISTLabel handles the awkward middle of video labeling: object merge and split across occlusions, resumable propagation after a restart, and review of uncertain frames. The export formats match common training stacks, and the application runs without internet access at runtime. The README is detailed, covering Windows, Linux, and macOS install paths, FFmpeg, sandboxing, checkpoints, and license boundaries. The fake backend makes it possible to inspect the UI without a GPU.

## Limitations / When NOT to Use

The project had 1 star on 2026-12-28 and is maintained by one research institute, with no independent evaluation found. It supports a single local account, so it is not a multi-user annotation platform. Real SAM 3 checkpoints are gated and carry Meta's SAM License; enabling `yolo_sam` pulls in Ultralytics under AGPL-3.0, and serving that combination as a network service may trigger those terms. The real backends need an NVIDIA GPU and tested Python versions, and macOS is limited to the fake backend. The README also notes that the release check calls the GitHub API, which needs network access if you want update notices.

## Integration Patterns

- Export YOLO masks or boxes for an Ultralytics training run, or COCO JSON for RF-DETR-style training; keep the exported split manifest with the dataset version.
- Use the single account behind a local reverse proxy with your own access control if the workstation is shared.
- Decide early whether to enable the Ultralytics-backed pre-annotation path; it changes the license surface of the deployment.
- Keep model checkpoints outside the repository and pin their versions, since VISTLabel never redistributes them.

## Resources

- [VISTLabel GitHub repository](https://github.com/It4innovations/VISTLabel)
- [VISTLabel user guide](https://github.com/It4innovations/VISTLabel/blob/main/docs/user-guide.md)
- [VISTLabel v1.3.0 release](https://github.com/It4innovations/VISTLabel/releases/tag/v1.3.0)

## Buzz & Reception

VISTLabel published v1.1.1, v1.2.0, and v1.3.0 on 2026-12-08, 2026-12-16, and 2026-12-22, and had 1 star on 2026-12-28. No Hacker News launch, independent benchmark, or third-party review was found. The feature and license details come from the repository's README and release notes.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
