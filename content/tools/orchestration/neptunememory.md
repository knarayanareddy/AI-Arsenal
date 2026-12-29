---
id: neptunememory
name: NeptuneMemory
type: tool
job:
  - memory-management
  - orchestration
description: "Apache-2.0 MCP memory server from AWS that stores episodic, decision and procedural memory in an Amazon Neptune Analytics graph"
url: "https://github.com/aws/neptune-memory"
cost_model: open-source
pricing_detail: "Apache-2.0 software; you pay for Amazon Neptune Analytics, S3, S3 Vectors and Bedrock resources in your own AWS account."
tags:
  - agents
  - memory
  - mcp
  - self-hosted
  - graphs
maturity: beta
stack:
  - python
free_tier: false
free_tier_limits: null
self_hostable: true
open_source: true
source_url: "https://github.com/aws/neptune-memory"
docs_url: "https://github.com/aws/neptune-memory#readme"
github_url: "https://github.com/aws/neptune-memory"
alternatives:
  - honcho
  - mem0
  - zep
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "AWS-backed Apache-2.0 MCP memory server with a clear graph model and harness setup; cost and operations depend on Neptune Analytics, S3 and Bedrock in your account."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "Several coding agents connect over MCP and need shared long-term memory for decisions, procedures and handoffs across sessions and projects."
  - "Your team already runs workloads in AWS and wants the memory graph and stored artifacts inside its own account with IAM and Bedrock controls."
avoid_when:
  - "You want a zero-infrastructure hosted memory service with a published monthly price; NeptuneMemory requires provisioned AWS graph resources and model access."
  - "The task only needs short conversation history inside one session; wiring a graph, S3 bucket, vector index and harness hooks is unnecessary overhead."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: AWS What's New (2026-12-10), GitHub README/LICENSE (Apache-2.0, Python, 165 stars, pushed 2026-12-24), deployment and getting-a-graph docs. No AWS deployment or hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

NeptuneMemory is an open-source Model Context Protocol server from AWS that gives coding agents persistent memory backed by an Amazon Neptune Analytics graph. It separates memory into episodic history, decision context, versioned procedures, work management and critical-thinking reviews, then shares one graph across agents and teammates.

AWS announced it on 2026-12-10. The software is Apache-2.0, but it runs inside the user's AWS account and depends on paid Neptune Analytics resources plus S3 and Bedrock, so it is closer to a self-hosted data system than to a free hosted memory app.

## Why It's in the Arsenal

Most memory tools in the catalogue optimise personalisation for one assistant or retrieval over documents. NeptuneMemory targets engineering teams that use several MCP-compatible coding harnesses and want a shared record of what was decided, which procedure worked and what happened next. The graph model also supports provenance and handoffs, which flat vector stores represent poorly.

It is the missing AWS-native option beside Honcho, Mem0 and Zep: teams already standardised on AWS can keep memory in their account, use IAM, and run the MCP server close to their data.

## Key Features

- Episodic memory records conversations, tool calls and outcomes; decision context records what was decided, why and what followed.
- Procedural memory stores reusable code, runbooks and standard procedures with versions and ratings.
- Work management tracks tasks, scopes and focus across projects, while critical-thinking tools flag gaps in reasoning.
- A shared graph carries provenance, handoffs and cross-session continuity for several people and agents.
- Harness bindings install the MCP server and hooks for Kiro CLI, Claude Code, tmux and other MCP-capable tools.
- Deployment targets include Kiro CLI, Claude Code and tmux, with a single setup command for the graph and harness.

## Architecture / How It Works

The Python MCP server stores memory nodes and edges in an Amazon Neptune Analytics graph in the user's AWS account. Content over 4 KB goes to an S3 bucket, a cold-tier vector index uses S3 Vectors, and Amazon Bedrock models produce embeddings and summaries. The setup flow creates or connects those resources and writes the graph identifier into the local configuration. Lighter workloads can use Neptune Graph Sessions, which scale to zero when idle, instead of an always-on provisioned graph.

A hook captures each turn and injects the current project's rules into prompts, so agents follow team conventions without a manual reminder. Harness installation binds the CLI or daemon to the MCP server; `neptune-memory harness status` shows what is bound. The MCP API exposes tools for episodes, decisions, procedures, resources and context graph operations. The server and data stay in the user's account, and the user pays for the underlying AWS services.

## Getting Started

Confirm the prerequisites first: Python 3.10 through 3.13, AWS credentials, and Bedrock model access in the chosen region. Create the Neptune Analytics graph, S3 bucket and S3 Vectors index using the repository's getting-a-graph guide, then clone and run the setup command:

```bash
git clone https://github.com/aws/neptune-memory.git
cd neptune-memory
bin/neptune-memory setup --graph-id g-example010
```

The setup command is interactive; `--yes` accepts defaults. Then bind a harness with the deployment guide, check `neptune-memory harness status`, and start the agent through the bound integration. Review the AWS resources and Bedrock usage before inviting a team, because every turn can generate embeddings, summaries and graph writes.

## Use Cases

1. **Shared coding-agent memory**: a team runs Claude Code, Codex and Kiro CLI against the same repository and wants decisions and procedures available across sessions.
2. **Runbook reuse**: an operations group versions a troubleshooting procedure, rates it after use, and lets later agents retrieve the proven version.
3. **Decision provenance**: an architecture decision records the alternatives considered and links the outcome, so a later change can trace why the current design won.
4. **Cross-project coordination**: a work graph links tasks, scopes and handoffs when several agents contribute to one delivery.

## Strengths

- The graph model separates episodic, decision, procedural and work memory, which gives agents specific query surfaces instead of one undifferentiated store.
- Apache-2.0 licensing plus in-account deployment gives teams inspection, IAM and data-residency control that hosted memory services do not.
- AWS maintains the project, with 165 stars and a push on 2026-12-24; the repository includes deployment, harness and MCP API guides.
- Harness bindings and automatic turn capture reduce the integration work for common coding agents.

## Limitations / When NOT to Use

- The software is free, but the service is not: Neptune Analytics, S3, S3 Vectors and Bedrock incur AWS charges, and an always-on graph can be a material monthly cost. No free tier is published for NeptuneMemory itself.
- Setup requires an AWS account, Bedrock model access, a graph, a bucket and a vector index; this is too much infrastructure for a single developer who only needs chat history.
- The project is new and in beta, with 165 stars and limited independent production evidence; the repository is also more active than mature memory platforms.
- The current implementation is Python and tied to AWS services, so portability to another cloud is not built in.
- Automatic turn capture can add embeddings and graph writes to every interaction, which raises cost and privacy questions for sensitive repositories.

## Integration Patterns

Use one graph per team or product boundary, with separate projects or tags for repositories, and bind the MCP server to each coding harness through the documented deployment targets. Keep the architecture decision record in the graph rather than in a separate wiki, link procedures to the outcomes that validated them, and use work items for tasks and handoffs. Apply least-privilege IAM to the graph, S3 bucket and Bedrock models, and monitor token and graph usage.

Do not put secrets, credentials or customer personal data into memory entries. For lighter or intermittent use, start with Neptune Graph Sessions to scale to zero; move to a provisioned graph only when continuous heavy use justifies the baseline cost.

## Resources

- [AWS announcement, 2026-12-10](https://aws.amazon.com/about-aws/whats-new/2026/12/neptunememory-amazon-neptune)
- [GitHub repository](https://github.com/aws/neptune-memory)
- [Getting a graph guide](https://github.com/aws/neptune-memory/blob/main/docs/getting-a-graph.md)
- [Deployment targets](https://github.com/aws/neptune-memory/blob/main/docs/DEPLOYMENT_TARGETS.md)
- [Harnesses guide](https://github.com/aws/neptune-memory/blob/main/docs/harnesses.md)

## Buzz & Reception

AWS announced NeptuneMemory on 2026-12-10 through its What's New feed. The repository showed 165 stars and a last push on 2026-12-24 when checked on 2026-12-28. No independent production review or hands-on deployment was found; cost and operational guidance comes from the official AWS documentation and the repository guides.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
