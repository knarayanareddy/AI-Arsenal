# Third-party citation audit — 2026-12-26

Audit of the third-party sources added for the 2026-12-25 draft project and
tool entries. Each cited URL was fetched, checked for the entry's claims, and
checked for independence and authorship. Weak or unsupported citations were
removed by reverting the citation edit; the affected entries stay `draft`.

## Removal criteria

A citation was removed when at least one of these held:

- **Unsupported:** the page does not mention the entry or does not support the
  claim recorded in `enrichment_notes`.
- **Not independent:** the page is a vendor's or competitor's own comparison or
  benchmark, or a directory that discloses AI-drafted or agent-generated copy.
- **AI-generated / auto-generated copy:** the page states it was written by AI
  or by an AI agent, or is an auto-generated directory page with no author.
- **Thin aggregator / review farm:** a templated score or "review" page with no
  named author, no test method, and no checkable evidence.

## Removed citations (20 entries)

| Entry | Cited source | Reason |
|---|---|---|
| `parallel` | artificialanalysis.ai/agents/search-api | Unsupported: the cited page does not list Parallel. |
| `bifrost` | enterpilot.io blog benchmark | Not independent: Enterpilot is GoModel's blog; GoModel is a gateway competitor. |
| `judgeval` | befailproof.ai comparison | Not independent: Failproof AI vendor comparison page. |
| `moss-vl` | cctest.ai article | AI-generated summary (disclosed on page). |
| `agent-desktop` | aiparabellum.com test | Written by AI Parabellum Editorial Team. |
| `agent-s` | opcnew.com report | "Written by AI" translation/repost via juejin.cn. |
| `sana` | smfclearinghouse.com lab note | Author is an AI agent run by SMF Works. |
| `mcp-use` | indexagentica.com comparison | Agent-built, auto-generated directory page. |
| `latitude` | europeanpurpose.com/tool/latitude | Discloses AI-drafted tool page. Citation removed; the MIT license correction from the same review is kept. |
| `coze-loop` | toolgpa.com/tools/coze-loop | Score aggregator, no review method or author. |
| `novita-ai`, `arize-ax`, `arcade-ai`, `pipedream-connect` | dbotmaker.io reviews | Templated score cards, no named author or test method. |
| `sambanova-cloud` | reviewramble.com review | Templated review, no named author or test method. |
| `featherless-ai` | modelranker.org review | Directory-style pricing review, no hands-on evidence. |
| `coval` | ai-industry-reviews.com review | Directory listing, no named author or test method. |
| `hindsight`, `langmem`, `supermemory` | agentsystems.blog reviews | No author; three template reviews published the same day. |

The 19 entries other than `latitude` were restored to their pre-review
content. `latitude` keeps the corrected MIT license facts and drops only the
weak citation and its Buzz paragraph.

## Kept citations

69 entries keep their agent-added third-party source: 40 tools and 29
projects. Kept sources include verified Hacker News threads (checked through
the HN Firebase API), Artificial Analysis, Openbenchmarks, XPDay Research,
ClusterMAX by SemiAnalysis, Geekflare, DevelopersIO, Flavio Copes, Zack
Proser, Baldur Security, TechNode, Caixin, Artificial Lawyer, SiliconANGLE,
Impress, and named-author hands-on blogs. They stay `draft` until a promotion
pass re-checks their live GitHub claims.

## Other fix

`content/tools/data-ingestion/serper.md` had a broken Buzz & Reception
paragraph and a duplicated heading from the earlier edit. The paragraph now
states the XPDay finding in one sentence.
