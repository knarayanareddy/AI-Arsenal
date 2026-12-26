---
id: "run-parallel-coding-agents-in-separate-git-worktrees"
title: "Run Parallel Coding Agents in Separate Git Worktrees"
category: "production-gotchas"
tags:
  - agents
  - code-gen
difficulty: "beginner"
impact: "high"
time_to_implement: "15 minutes"
phase: agents-and-orchestration
effort: minutes
estimated_time: "~15 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - parallel-coding-agents
  - multi-agent-development
  - code-review
gotchas:
  - "Git worktrees share repository history and refs; they prevent file collisions, not malicious access to the main repository or credentials"
  - "A new worktree does not contain gitignored files such as .env or local model caches, so setup fails unless those files are copied or reinstalled"
  - "Agents left in old worktrees keep editing branches that are never merged; remove or prune worktrees after each task"
source_url: https://code.claude.com/docs/en/worktrees
related_tips:
  - add-a-max-step-budget-to-every-agent
  - require-human-approval-for-irreversible-actions
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Claude Code worktrees docs (https://code.claude.com/docs/en/worktrees) assign one worktree and branch per parallel session and require cleanup. Independent: Git worktree reference (https://git-scm.com/docs/git-worktree) confirms separate working trees per branch. No run."
---

## What & Why

Two coding agents editing the same checkout will overwrite each other's files, mix staged changes, and race on build artifacts. A git worktree is a separate working directory with its own files and branch that shares the same repository history. Giving each agent its own worktree keeps edits and test runs isolated; you then review and merge each branch like a normal pull request. Claude Code documents the same pattern for parallel sessions.

## Before / After

**Before:**

```bash
# one checkout, two agents
agent-a "fix the auth bug" &
agent-b "add billing tests" &
# both write src/app.py and run git add; changes collide
```

**After:**

```bash
git worktree add ../repo-auth -b agent/auth-fix
git worktree add ../repo-billing -b agent/billing-tests
(cd ../repo-auth && claude --worktree auth-fix) &
(cd ../repo-billing && claude --worktree billing-tests) &
```

Each agent edits and commits on its own branch. Merge through review after tests pass.

## Implementation

Create one worktree per independent task or file set before launching the agent. Install dependencies inside each worktree or use a shared cache that does not write into another worktree. List required gitignored files in `.worktreeinclude` when the harness supports it, or copy them with explicit file permissions. Give each agent a disjoint file list in its brief. After the work is merged, remove the worktree and its temporary branch; run `git worktree prune` after manual deletions.

## Gotchas

- Worktrees are not a security sandbox; an agent can still read sibling directories and the main `.git` directory unless the container restricts them.
- Each worktree has its own build cache and node_modules, so parallel builds can consume much more disk and memory.
- A branch created from an old commit will miss later fixes; rebase or merge the base branch before review.
- Running package managers that write to a shared global cache can still contend across agents.

## When NOT to Apply

- One agent is working on a single task with no parallel edits; a second worktree adds setup cost without isolation benefit.
- The task requires two agents to edit the same file in real time; split the work by file or use sequential handoffs instead.
- The project is not a git repository, unless your tool provides an equivalent isolated checkout hook.

## Verification

Start two agents in separate worktrees and confirm an edit in one does not change `git status` in the other. Run each worktree's test command and record its commit SHA. Confirm each branch merges cleanly after review, and check `git worktree list` plus disk usage to confirm stale worktrees are removed.
