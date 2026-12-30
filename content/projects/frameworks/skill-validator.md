---
id: skill-validator
name: Skillland Validator
version_tracked: "v0.11.2"
artifact_type: tool
category: tooling
subcategory: tools
description: "MIT linter and library that checks SKILL.md agent skills against quoted spec, vendor and security guidance"
github_url: "https://github.com/skillland-io/skill-validator"
license: "MIT"
primary_language: "TypeScript"
org_or_maintainer: "Skillland"
tags: [agents, security, guardrails, code-gen]
maturity: beta
cost_model: open-source
github_stars: 71
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://skillland.io/"
demo_url: "https://skillland.io/"
paper_url: null
paper_id: null
phase: framework
domain: [language]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Rule-backed SKILL.md validator with CLI, JavaScript API, GitHub annotations and area-level security scoring"
best_for:
  - "You ship SKILL.md folders for Claude Code, Codex or other Agent Skills clients and want a CI check before merging."
  - "You need to audit installed skills for specification, structure, description and security issues with findings that quote the source guidance."
avoid_if:
  - "You need to execute or sandbox an agent skill; this tool only statically lints files and instructions."
  - "You require a vendor-published score or a different skill format; the scoring formula is Skillland's own and SKILL.md is the assumed format."
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (MIT), release v0.11.2 (2026-12-14), ungh metadata (71 stars, created 2026-11-20, pushed 2026-12-28), and HN story 50889337 (34 points, 2026-12-14). CLI, scoring and library docs checked; no skill scan run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50889337"
    date: "2026-12-14"
    description: "Show HN thread reached 34 points and 4 comments on 2026-12-14."
featured: false
status: active
---

## Overview

Skillland Validator (`@skillland/validator`) is an MIT-licensed linter for agent skills stored as `SKILL.md` folders. It targets Claude Code, Codex, Grok Build and other clients that follow the Agent Skills specification, and every rule quotes the official guidance it relies on. The project was shown on Hacker News on 2026-12-14 and released v0.11.2 the same day.

## Why it's in the Arsenal

Agent skills combine instructions, references and sometimes scripts, so a weak description, broken link or risky instruction can stop a skill from loading or widen its attack surface. Skillland Validator turns scattered specification and vendor guidance into a repeatable check that can run locally, in a coding agent or on every pull request. Its rules carry citations, which makes a finding easier to review than an unexplained style warning.

## Architecture

The package contains a rule set and a scorer. `RULES` stores each rule's title, severity, explanation, failing and passing examples, plus source quotes with labels and URLs. A skill starts at 100 points; each failing rule costs 25 points for an error, 8 for a warning and 2 for a suggestion, counted once per rule. Scores map to A through F, and four areas - Specification, Description, Structure and content, and Security - receive their own grades. Invalid or missing YAML frontmatter caps the overall score at 59. The CLI reads a skill folder whole, so checks for bundled links, nested references and scripts can run, and it can also scan installed skill folders. It outputs text, JSON or GitHub annotations for CI, and offers the same logic as an importable library.

## Ecosystem Position

No other catalog entry focuses on static linting of agent skill folders. Runtime tools such as [Claude Agent SDK](claude-agent-sdk.md) load and execute skills, while Skillland Validator checks the files before a runtime sees them; it does not execute prompts or sandbox scripts. Compared with a generic Markdown linter, its rules are tied to Agent Skills and vendor security guidance, but the scoring formula is Skillland's own rather than a published standard. It is therefore best treated as a CI and review aid, not as proof that a skill is safe.

## Getting Started

Check one skill folder or every installed skill:

```bash
npx -p @skillland/validator skillland check ./my-skill
npx -p @skillland/validator skillland check --installed
```

Use it as a GitHub Action:

```yaml
- uses: skillland-io/check-action@v1
  with:
    path: skills
    min-score: 80
    min-area-grade: security=A
```

The library API returns the score, grade, area grades and findings:

```ts
import { validateSkill } from "@skillland/validator";

const report = validateSkill({
  skillMd: mySkillMarkdown,
  folderName: "my-skill",
});
console.log(report.score, report.grade, report.findings);
```

## Key Use Cases

1. **Pull-request gate**: annotate changed skill files with findings and fail CI below a score or security-grade threshold.
2. **Installed-skill audit**: scan `~/.claude/skills`, `~/.agents/skills`, `~/.codex/skills`, `~/.cursor/skills` and `~/.grok/skills` for duplicates and structural problems.
3. **Skill authoring loop**: let a coding agent run the CLI, fix findings and re-run until a skill reaches the chosen grade.

## Strengths

- Each rule displays the exact official sentence and URL it depends on, so reviewers can check whether the rule still applies.
- Separate area grades make security and description quality visible instead of hiding them in one aggregate number.
- The CLI reads whole folders, follows symlinks once and compares skills in one run for duplicate names.
- The library runs in Node and the browser, and the GitHub annotation format fits existing pull-request checks.

## Limitations

The validator is a static linter: it does not run a skill, test prompt-injection resistance or enforce runtime permissions. The score formula is Skillland's own and may change between minor versions; an error caps its area at 59, which is a policy choice rather than a measured risk. Rules rely on vendor docs and the Agent Skills specification, so changes there require rule updates, and installed-skill scans intentionally skip plugin skills. The project was at v0.11.2 with 71 stars on 2026-12-28, and no independent evaluation of its precision or false-positive rate was found.

## Relation to the Arsenal

Pair Skillland Validator with agent runtimes such as [Claude Agent SDK](claude-agent-sdk.md): validate the skill folder in CI, then let the runtime load it. It complements evaluation harnesses that test model behaviour because it checks the skill artifact itself rather than the model's outputs, and it gives teams a concrete gate before adding new `SKILL.md` files to shared repositories.

## Resources

- [GitHub repository](https://github.com/skillland-io/skill-validator)
- [npm package](https://www.npmjs.com/package/@skillland/validator)
- [Skillland website](https://skillland.io/)
- [GitHub Action](https://github.com/skillland-io/check-action)
- [Show HN thread](https://news.ycombinator.com/item?id=50889337)
