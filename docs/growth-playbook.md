# Growth and discovery playbook

Date: 2026-12-28

This note records the patterns found in strong GitHub directories and the changes made in this repository. It also lists the repository settings and launch steps that cannot be changed from a file in the repository.

## What the best repositories do

| Repository | What it does well | What AI Arsenal adopted |
|---|---|---|
| [awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | Large visual banner, a featured gallery, a quick start in the first screen, short one-line descriptions, and a clear star call to action. Its README shows a 150K-star badge. | Full-width product screenshot, short value line, action links, and a clear star and share section. |
| [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Visual banner, a generated project ticker, a "Recently Added" block, compact per-entry badges, and strict contribution rules. About 60,565 stars on 2026-12-25 ([Studio1 HQ](https://www.studio1hq.com/blog/awesome-lists)). | Real UI screenshots, stronger top-level navigation, and a short "Start Here" table. |
| [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Category-first structure and short entries with clear signals. It reaches the MCP audience directly. About 99,501 stars on 2026-12-25 ([Studio1 HQ](https://www.studio1hq.com/blog/awesome-lists)). | MCP is now named in the hero, page description, topics, and social card. |
| [best-of-ai](https://github.com/best-of-ai/best-of-ai) | A clear promise: reviewed and ranked tools, not another scraped list. A leaderboard gives visitors a starting point. | "Curated, not scraped" and "Decisions, not just descriptions" are now stated at the top. |
| [awesome-lists-research](https://github.com/depuschm/awesome-lists-research/blob/main/REPORT.md) | Analysis of 50k+ awesome lists: top lists cut weak entries; they use PR templates, issue forms, CI, and longer contribution guides more often than small lists. | No new entries were added for volume. Existing schema, editorial, and CI gates stay in place. |

Two smaller points came from the same research:

- A directory's value is its rejection rate, not its size. Large lists such as awesome-python and awesome-react cut entries to keep quality high ([awesome-lists-research](https://github.com/depuschm/awesome-lists-research/blob/main/REPORT.md)).
- Makers and contributors respond to clear rules, fast review, and public recognition ([awesome-online-tools case study](https://dev.to/utilzyhub/no-badge-no-fee-github-prs-how-a-community-tools-directory-reached-130-listings-13n2)).

## What changed in this repository

1. The README now opens with a real screenshot of the live catalogue, a benefit-led headline, a short description, four action links, and four badges.
2. A "Why AI Arsenal?" section explains the difference from a plain link list: schema validation, tool verdicts, dated reviews, alternatives, JSON, and MCP.
3. Two more real screenshots show the Technology Radar and Stack Builder.
4. A "Start Here" table maps common goals to a direct path.
5. The README ends with a short share and star section and a simpler first-contributor invitation.
6. The home page title and description now match the words people search for: AI tools, LLM frameworks, RAG, agents, MCP, benchmarks, and architecture guides.
7. The home page now has a canonical URL, Open Graph and Twitter metadata, image dimensions, image alt text, and JSON-LD for the website, site search, and the open dataset.
8. The Open Graph card is regenerated with a clear value line. It embeds its own fonts, so text no longer disappears when the render machine has no system fonts. The card is now 1200×630 and under 1 MB.

## Keywords, without stuffing

GitHub repository search reads the repository name, description, and topics by default. It reads the README only when a search adds `in:readme` ([GitHub search docs](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories), [Orviqa, 2026-12-02](https://orviqa.dev/blog/github-repository-seo)). Google and other web search engines do read the README and the website pages.

So the useful place for keywords is:

- the GitHub About description and topics;
- the site `<title>`, meta description, and JSON-LD;
- headings and body text that answer a real question;
- page titles such as "Alternatives to X" and "X vs Y", which the site already generates.

Do not paste a long comma-separated keyword dump into the README or add unrelated topics. That looks like spam, can break topic limits, and does not raise quality. The meta keywords tag on the site is kept short and relevant for older crawlers; Google ignores it.

## Repository settings to apply

These settings live in GitHub and cannot be committed as files.

**About description**

```text
Open-source AI engineering directory: AI tools, LLM frameworks, RAG & agents, papers, benchmarks and architecture guides. Website, JSON API, MCP.
```

**Homepage**

```text
https://knarayanareddy.github.io/AI-Arsenal/
```

**Topics (20 maximum; lowercase, numbers, hyphens, 50 characters or less)**

```text
artificial-intelligence
machine-learning
generative-ai
ai
llm
ai-tools
ai-agents
llm-frameworks
rag
mcp
model-context-protocol
ai-engineering
prompt-engineering
fine-tuning
model-serving
benchmarks
awesome-list
knowledge-base
developer-tools
open-source
```

**Social preview**

Upload [`web/public/og-image.png`](../web/public/og-image.png) in **Settings → General → Social preview**. GitHub recommends 1280×640 or at least 640×320 and a file under 1 MB ([GitHub docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)). This card is 1200×630 and about 235 KB.

GitHub topics are free-form and allow up to 20 topics ([GitHub docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)).

## Launch plan

Do these in order. Do not post the same text everywhere on the same day.

1. **Fix the repository first.** Apply the About text, topics, homepage, and social preview above. Check that the link preview on X, LinkedIn, Slack, and Discord shows the new card.
2. **Ask 5–10 relevant maintainers or communities for feedback before promoting.** A short, specific question works better than a bare link.
3. **Share with the agent and local-AI audiences.** The MCP server, JSON API, and schema-first data are the differentiators for these groups.
4. **Submit to a few fitting awesome lists.** Read each list's contribution rules first and send one entry or one resource, not a mass PR.
5. **Keep moving.** A small update each week (new entries, refreshed links, a new comparison page) gives people a reason to return and gives search engines fresh content.

### Draft posts

These are drafts. Review them and replace any count before posting.

**Show HN**

Title:

```text
Show HN: AI Arsenal – a schema-validated directory of AI tools and papers
```

Body:

```text
Most AI tool lists are flat link dumps: no review dates, no verdicts, and no way to query the data.

AI Arsenal is an open-source catalogue of 2,100+ AI engineering entries: tools, open-source projects, LLM frameworks, RAG and agent systems, papers, benchmarks, and architecture guides. Each catalogue entry is Markdown with validated YAML frontmatter. Reviews are dated, and tools carry a written verdict.

The same data powers a searchable website, a static JSON API, and a zero-dependency MCP server. No signup. Code is MIT; content is CC-BY-4.0.

Site: https://knarayanareddy.github.io/AI-Arsenal/
Repo: https://github.com/knarayanareddy/AI-Arsenal

I would like feedback on two things: whether the entry pages answer the questions you need when choosing a tool, and which categories or comparisons are missing.
```

**Reddit or community post**

Title:

```text
I built an open-source, machine-readable catalogue of AI tools and papers (JSON API + MCP)
```

Body:

```text
I kept losing time comparing AI tools across tabs, old posts, and undated lists. So I built AI Arsenal: a schema-first catalogue with dated reviews, alternatives, structured frontmatter, and verdicts on tools.

It covers tools, open-source projects, frameworks, RAG and agent systems, papers, benchmarks, and architecture guides. You can browse the site, fetch the JSON, or connect the MCP server to an agent.

Site: https://knarayanareddy.github.io/AI-Arsenal/
Source: https://github.com/knarayanareddy/AI-Arsenal

It is free and open source. I am looking for feedback on coverage and on what would make the comparisons more useful.
```

**Short social post**

```text
Finding the right AI tool usually means ten tabs and a lot of hype.

AI Arsenal is an open-source, schema-first catalogue with dated reviews, tool verdicts, alternatives, a JSON API, and an MCP server.

Browse: https://knarayanareddy.github.io/AI-Arsenal/
```

## How to measure progress

Use GitHub's own numbers first; no tracking script is needed:

- **Stars and forks.** Watch the weekly change, not the daily number.
- **Traffic → referrers.** GitHub Insights shows which sites send visitors.
- **Clones and popular content.** Shows whether people use the data and which entries draw interest.
- **Issues and pull requests from people other than the maintainer.** This is the best sign of a useful community project.
- **Search impressions and clicks** in Google Search Console after the site is verified.

Set one 30-day goal, for example: 10 external issues or PRs, 3 accepted awesome-list entries, and 2 useful launch posts. Do not buy stars, fake reviews, or bulk-submit PRs. Those tactics damage trust and can get the repository or account limited.

## Sources checked on 2026-12-28

- [awesome-llm-apps README](https://raw.githubusercontent.com/Shubhamsaboo/awesome-llm-apps/main/README.md)
- [awesome-claude-code README](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md)
- [awesome-mcp-servers README](https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md)
- [best-of-ai README](https://raw.githubusercontent.com/best-of-ai/best-of-ai/main/README.md)
- [awesome-lists-research report](https://github.com/depuschm/awesome-lists-research/blob/main/REPORT.md)
- [Studio1 HQ awesome-list data, 2026-12-25](https://www.studio1hq.com/blog/awesome-lists)
- [GitHub Docs: classifying a repository with topics](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)
- [GitHub Docs: social media preview](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)
- [GitHub Docs: about READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [Orviqa: GitHub repository SEO, 2026-12-02](https://orviqa.dev/blog/github-repository-seo)
