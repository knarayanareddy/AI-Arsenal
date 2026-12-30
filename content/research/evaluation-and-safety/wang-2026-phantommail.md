---
id: wang-2026-phantommail
title: "PhantomMail: Misleading LLM Email Assistants with Hidden Text and Impostor Replies"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Wang, M."
  - "Saxena, N."
arxiv_id: "2612.32569"
arxiv_url: "https://arxiv.org/abs/2612.32569"
pdf_url: "https://arxiv.org/pdf/2612.32569"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Email assistants can be misled without an instruction: hidden HTML and outsider replies are passed by Gmail connectors, and prompt-injection detectors flag none of the attack emails."
key_contribution: "Presents PhantomMail, two instruction-free attacks that exploit email connectors passing text the user cannot see, and shows that visible-text-only extraction blocks every tested hiding method while reply-address binding blocks impostor replies."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [security, agents, tool-use, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.32569 abs metadata and abstract (posted 2026-12-19). Comment: 22 pages, 9 figures, 10 tables. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Large language model assistants now read a user's Gmail, summarize it and draft replies. Prior work treats the risk as prompt injection in which an email carries an instruction that hijacks the assistant. This paper argues that an assistant does not read the same email the user sees, and an email that asks for nothing can still mislead it. PhantomMail presents two instruction-free attacks: a false fact hidden in invisible HTML, and a reply an outsider places inside a colleague's conversation. Both exploit a measured gap in email connectors.

## Why it's in the Arsenal

Email assistants are connected to personal and work inboxes, where a wrong fact can change a meeting or redirect a payment. PhantomMail shows that filtering prompt-injection instructions is not enough, because hidden text and spoofed replies can change what the assistant reports without ever issuing a command.

## Core Contribution

The authors measure whether email connectors pass text that the user cannot see, testing every commercial Gmail connector available to them and 51 open-source connectors. They then build two instruction-free attacks: hidden HTML carrying a false fact and an impostor reply inserted into an existing thread. They evaluate GPT-, Claude- and Gemini-based assistants, replay payment-detail requests, test live delivery to one assistant and check whether prompt-injection detectors flag the attack emails. They also test extracting only user-visible text and binding the reply address outside the model.

## Key Results

- Every commercial Gmail connector tested and 82% of 51 open-source connectors passed the model text that the user could not see (2026).
- GPT-, Claude- and Gemini-based assistants followed an injected instruction in only 1 of 21 runs, yet reported a hidden meeting change as fact in 18 of 21 runs (2026).
- After the user asked for details such as where to pay, three models gave the attacker's bank account, link or phone number from hidden text in the search snippet in 91 of 96 replays, as often as from visible text (2026).
- With real delivery, the Gemini-based assistant took an outsider's reply for a colleague's message in all three runs and saved a confirmation to the outsider in the user's drafts (2026).
- Prompt-injection detectors flagged none of the attack emails, while extracting only the text the user's mail client displays removed every hiding method tested (2026).

## Methodology

The authors first measure the gap between what email users see and what connectors pass to the model, covering every commercial Gmail connector they tested and 51 open-source connectors. They implement two attacks without instructions: invisible HTML that contains a false fact and an outsider reply inserted into a colleague's thread. They run these against GPT-, Claude- and Gemini-based email assistants, count how often the model treats hidden content as fact, replay payment-detail follow-up questions, test live delivery in three runs, and evaluate prompt-injection detectors and visible-text-only extraction.

## Practical Applicability

If you build an email or document assistant, pass only the text the user's mail client actually displays, and keep external reply addresses outside model control so a generated draft cannot confirm to an impostor. Do not rely on prompt-injection detectors to catch instruction-free false facts or spoofed thread replies. Show users the source of quoted facts and payment details, and test connectors on hidden HTML, search snippets and reply metadata before connecting a mailbox.

## Limitations & Critiques

The evaluation focuses on Gmail connectors and three model families, so other mail systems and enterprise connectors may behave differently. The live-delivery experiment covers only three runs with one assistant, and the replay results for payment details come from a controlled prompt sequence. The abstract does not link a public code release, and no independent reproduction was identified on 2026-12-28. Visible-text extraction and reply-address binding are tested mitigations, but the paper does not report a complete deployment study of them; the work is a December 2026 preprint. The attack also reflects the specific Gmail connectors and hidden-text patterns tested; other email clients, enterprise gateways or rendering pipelines may expose different text, and the paper does not evaluate a production patch or measure user detection of spoofed replies over time. The result is strongest as a connector-design audit: any assistant that reads mail should test its own extraction path and reply metadata handling rather than assuming the three model families here represent all deployments.

## Reproductions & Follow-up Work

No code or artifact repository was linked in the arXiv metadata checked on 2026-12-28, and no independent replication was identified. The paper was posted on 2026-12-19. A useful follow-up would re-run the hidden-HTML and impostor-reply tests on live connectors after visible-text-only extraction is deployed.

## Relation to the Arsenal

This paper extends agent-boundary and tool-security entries such as `liu-2026-mcp-execution-control`, `yang-2026-agentboundary` and `li-2026-adr-agentic-security` into email-specific connectors. It also relates to `chen-2026-redagentbench` and `zou-2025-ai-agent-red-teaming` on red-teaming, and to `zou-2025-ai-agent-red-teaming` on attacks that do not rely on an explicit instruction.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.32569)
- [arXiv](https://arxiv.org/abs/2612.32569)
