# slice-15-projects-15 — stale-content refresh (2026-12-27)

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 8 notable corrections. All 25 files parse via `readMarkdown`.

| Path | What changed |
|---|---|
| `content/projects/inference-engines/mistral-rs.md` | Stars 7,928 → 7,979 (last push 2026-12-04 confirmed); date/notes refreshed. |
| `content/projects/inference-engines/mlc-llm.md` | Stars 23,442 → 23,689; date/notes/buzz figure refreshed; `enrichment_status: verified` kept. |
| `content/projects/inference-engines/nunchaku.md` | Stars 3,971 → 3,975; removed `actively-maintained` (last push 2026-09-06); date/notes refreshed. |
| `content/projects/inference-engines/nvidia-dali.md` | Stars 5,809 → 5,816, last commit 2026-12-18; notes/buzz/footer refreshed. |
| `content/projects/inference-engines/nvidia-tensorrt.md` | Stars 13,514 → 13,554, last commit 2026-12-22; notes/buzz/footer refreshed. |
| `content/projects/inference-engines/nvidia-transformerengine.md` | Stars 3,635 → 3,642, last commit 2026-12-24; notes/buzz/footer refreshed. |
| `content/projects/inference-engines/ollama.md` | Stars 189,974 → 191,515, last commit 2026-12-26; date/notes refreshed. |
| `content/projects/inference-engines/onnx-onnx.md` | Stars 21,841 → 21,877, last commit 2026-12-26; notes/buzz/footer refreshed. |
| `content/projects/inference-engines/onnxruntime.md` | Stars 144 → 313, last commit 2026-12-26; removed stale "21k stars" from notes and buzz description. |
| `content/projects/inference-engines/oobabooga-textgen.md` | Stars 47,761 → 47,769; notes/buzz/footer refreshed. |
| `content/projects/inference-engines/openvino.md` | Stars 13,851 → 13,939, last commit 2026-12-25; collapsed multi-line note into dated refresh note. |
| `content/projects/inference-engines/run-llama-llama-deploy.md` | Confirmed archived; added archival notice to Limitations, updated docs/buzz/footer, removed dead CLI-reference link. |
| `content/projects/inference-engines/semantic-router.md` | Stars 6,695 → 6,944, last commit 2026-12-26; date/notes refreshed. |
| `content/projects/inference-engines/sglang.md` | Stars 39,750 → 40,235, last commit 2026-12-27; date/notes refreshed. |
| `content/projects/inference-engines/sherpa-onnx.md` | Stars 16,592 → 16,913, last commit 2026-12-26; date/notes refreshed. |
| `content/projects/inference-engines/snakers4-silero-vad.md` | Stars 10,883 → 10,998, last commit 2026-11-26; notes/buzz/footer refreshed. |
| `content/projects/inference-engines/speechrecognition.md` | Stars 9,007 → 9,015, last commit 2026-12-25; date/notes refreshed. |
| `content/projects/inference-engines/tensorrt-llm.md` | Stars 15,254 → 15,400, last commit 2026-12-27; noted mixed Apache-2.0/NVIDIA SLA licensing from LICENSE; notes/buzz/footer refreshed (stale "draft" footer fixed). |
| `content/projects/inference-engines/text-generation-inference.md` | Stars 10,867 → 10,865; body 10,882 → 10,865 (3 places); confirmed archived; date/notes refreshed; `verified` kept. |
| `content/projects/inference-engines/text-generation-webui.md` | Stars 47,761 → 47,769; removed `actively-maintained` (last push 2026-08-17); noted repo-name overlap; notes/buzz refreshed. |
| `content/projects/inference-engines/vllm.md` | Stars 98,730 → 99,670, last commit 2026-12-27; date/notes refreshed. |
| `content/projects/inference-engines/vosk-api.md` | Stars 15,318 → 15,342, last commit 2026-12-15; collapsed multi-line note into dated refresh note. |
| `content/projects/inference-engines/whisper-cpp.md` | Stars 56,114 → 56,499; date/notes refreshed. |
| `content/projects/inference-engines/whisperx.md` | Stars 26,724 → 27,198, last commit 2026-12-24; notes/buzz refreshed. |
| `content/projects/training-and-alignment/alignment-handbook.md` | Stars 5,730 → 5,739; date/notes refreshed. |

## Notable corrections

- **onnxruntime**: live GitHub repo shows 313 stars (ungh.cc and GitHub page agree), down sharply from the 21k recorded in July 2026. Updated `github_stars` and removed the stale "21k stars" claim from notes and buzz description.
- **run-llama-llama-deploy**: repo is a public archive (last push 2026-11-13). Status was already `archived`; added the archival notice to Limitations, fixed Resources (the `developers.llamaindex.ai/python/llama_deploy/` page returns 404), updated notes/footer.
- **tensorrt-llm**: LICENSE confirms Apache-2.0 by default with several kernel/cubin directories under the NVIDIA Software License Agreement; kept `license: Apache-2.0`, recorded the mixed licensing in notes, and replaced the stale "draft" footer.
- **text-generation-inference**: remains archived (last push 2026-03-21); updated body star figures 10,882 → 10,865.
- **nunchaku / text-generation-webui**: removed `actively-maintained` health signal because last push is older than 30 days (2026-09-06 and 2026-08-17).
- **text-generation-webui ↔ oobabooga-textgen**: both entries now point at `https://github.com/oobabooga/textgen` (the repo was renamed). I did not merge or delete either entry; the coordinator may want to decide whether both should remain.
- **semantic-router**: canonical repo is under `vllm-project`; entry already used that URL, confirmed live.
- **mlc-llm**: line saying "360 open issues" left unchanged because the shared unauthenticated GitHub API was rate-limited and open-issue counts could not be re-verified.

## Sources unreachable

None. One bot-blocked link was left unchanged as valid: `https://www.buildmvpfast.com/blog/vllm-vs-tgi-llm-serving-benchmarks-2026` returns 403 to automated clients (vllm). The `localhost:11434` URL in ollama is an example API endpoint, not a live link. All 25 GitHub repos and docs URLs resolved live.
