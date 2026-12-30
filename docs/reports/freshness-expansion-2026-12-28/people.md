# People slice report — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Owner: people slice. Scope: new files in `content/community/people/` only, plus this report.

## Result

Target: 12 new person entries. Actual: **12** (all dated `2026-12-28`, `added_by: repo-maintainer`, `enrichment_status: draft`). No existing people, generated files, scripts, schemas, or other agents' files were edited. No generation, commit, or push was run.

## Entries written

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `ivan-titov` | `content/community/people/ivan-titov.md` | http://ivan-titov.org/ | Co-author, *Learning Efficient Linguistic Protocols for Agent Communication* (arXiv:2612.39676), posted 2026-12-24 | Personal site and Edinburgh profile confirm professor role at Edinburgh and Amsterdam; X account linked from site; arXiv metadata checked. |
| `emilio-ferrara` | `content/community/people/emilio-ferrara.md` | https://emilio.ferrara.name/ | Author, *Language Models as Observers of Their Own Bias* (arXiv:2612.34280), posted 2026-12-21 | USC faculty pages and personal site confirm professor and HUMANS Lab role; GitHub lists USC and the site; paper entry checked. |
| `ivan-habernal` | `content/community/people/ivan-habernal.md` | https://trusthlt.org/ | Co-author, *SoK: Evaluation of Jailbreak Attacks on LLMs is Flawed* (arXiv:2612.19281), posted 2026-12-11 | TrustHLT site and Ruhr University Bochum profile confirm W3 professorship and group leadership; GitHub profile checked. |
| `alison-gopnik` | `content/community/people/alison-gopnik.md` | https://alisongopnik.com/ | Co-author, *Human Preferences of Sycophantic Behavior in Language Models* (arXiv:2612.39894), posted 2026-12-23 | UC Berkeley Psychology profile and personal site confirm Professor of the Graduate School role and developmental research; arXiv page checked. |
| `theo-browne` | `content/community/people/theo-browne.md` | https://t3.gg/ | `pingdotgg/t3os` repo created 2026-12-21; public launch coverage 2026-12-25 | Y Combinator founder profile and ping.gg confirm CEO of Ping Labs; GitHub profile and X account linked; repo README and t3os.dev checked. |
| `yetone` | `content/community/people/yetone.md` | https://github.com/yetone | `yetone/alma` repo created 2026-12-24 | GitHub profile and GitHub Stars profile confirm software-engineer role and projects; Alma repo lists yetone as author; X bio lists avante.nvim and alma.now. |
| `jan-oberhauser` | `content/community/people/jan-oberhauser.md` | https://n8n.io/ | n8n Werk open-sourced on 2026-12-21 (repo created 2026-12-10) | n8n press page and EU speaker profile confirm founder/CEO since 2019; LinkedIn post announces Werk; GitHub profile checked. |
| `yixuan-tang` | `content/community/people/yixuan-tang.md` | https://yixuantt.github.io/ | First author, *BenchSage* (arXiv:2612.40707), posted 2026-12-24 | Personal site and OpenReview confirm HKUST PhD student advised by Yi Yang; GitHub links the site; BenchSage repo and arXiv checked. |
| `yi-yang` | `content/community/people/yi-yang.md` | https://yya518.github.io/ | Co-author, *BenchSage* (arXiv:2612.40707), posted 2026-12-24 | HKUST faculty profile and personal site confirm Associate Professor, Lee Heng Fellow, and CBSA director; arXiv and BenchSage repo checked. |
| `kamil-pyc` | `content/community/people/kamil-pyc.md` | https://pyckamil.github.io | `PycKamil/skyfall` repo created 2026-12-19; v0.1.0 released 2026-12-21 | GitHub profile and portfolio confirm AI engineer role; Skyfall repo, release notes and site checked; X profile lists Skyfall. |
| `hyunseob` | `content/community/people/hyunseob.md` | https://hyunseob.me | `HyunSeob/droidpod` repo created 2026-12-10; v1.2.0 released 2026-12-28 | GitHub profile and personal site confirm Seoul-based developer; DroidPod repo/releases and iphone-cli repo checked; X profile linked. |
| `manu-rueda` | `content/community/people/manu-rueda.md` | https://manurueda.com/ | `manurueda/dardo` repo created 2026-12-22; Show HN item 51011192 | Personal site and GitHub profile confirm builder/founder role; Dardo repo and architecture note checked; contact page lists X handle. |

## Rejected or deferred candidates

- **Annya Dahmani** (co-author of the sycophancy paper) — deferred; paper and OpenReview authorship verified, but no independent personal site or channel was verified in the timebox.
- **Walid Boulanouar** (Freefall author, predecessor of Dardo) — deferred; Dardo's December release was the window event, and no separate dated window event for Freefall was verified.
- **Riqwan T.** (n8n engineer who started Werk) — deferred; the public announcement and LinkedIn comment identify him, but no independent personal site or GitHub profile was verified.
- **GitHub `yya518`** — not used as a Yi Yang channel; the site is hosted on that account, but profile ownership was not independently confirmed beyond the Pages host.
- Existing 25 person entries — skipped as duplicates.

## Validation

Run from the repo root on 2026-12-28 with the shared tree:

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed; zero findings on the 12 files |
| `node scripts/validate-taxonomy.js` | 0 | Passed; zero findings on the 12 files |
| `node scripts/validate-structure.js` | 1 (shared tree) | Zero findings on the 12 files; final shared-tree failure is a sibling tip file `content/tips-and-tricks/fine-tuning/run-harm-and-attack-evals-after-domain-lora.md` (banned word "obviously") |
| `node scripts/validate-internal-links.js` | 0 | Passed; zero findings on the 12 files |
| `node scripts/validate-editorial-quality.js --all` | 0 | 425 baseline findings suppressed; no new findings |
| `node scripts/check-duplicates.js` | 0 | Passed; checked 2,479 content entries; no duplicate IDs |

External URL check: 63 unique URLs were extracted from the 12 files. 61 returned HTTP 2xx/3xx with a browser user agent. Two returned HTTP 403 to automated requests (`research.ed.ac.uk` Edinburgh profile and the HKUST faculty-profiles page); both were removed from the entries and replaced with already-verified primary links. The remaining 61 URLs are all 2xx.

## Flags for the coordinator

- No taxonomy gaps were found for these entries; tags use only values from the Tag Taxonomy (`llm`, `agents`, `evaluation`, `research`, `security`, `alignment`, `tool-use`, `orchestration`, `retrieval`, `local`, `mcp`).
- `yetone` and `HyunSeob` use their public handles as names because no independently verified full legal name was needed; private details and emails were not added.
- Some channel counts are intentionally small (Alison Gopnik and Yi Yang have a verified website only); no unverified social accounts were added.
