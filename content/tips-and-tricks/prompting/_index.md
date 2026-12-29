---
title: "Prompting Tips & Tricks"
section: "tips-and-tricks/prompting"
auto_generated: false
---

# Prompting Tips & Tricks

## What belongs here

Interventions for system prompt design, few-shot construction, instruction clarity, output format control, prompt compression, and template patterns — anything that changes the text of the prompt itself or the message-role structure it's assembled into.

## What does NOT belong here

A tip about how to size or rerank retrieved chunks belongs in `rag-and-retrieval/`, even if the fix is expressed as a prompt change, unless the failure mode is prompt-structure-specific (e.g. instruction placement, delimiter use). A tip about the agent's tool-use loop belongs in `agents-and-orchestration/`. Choosing a prompting *framework* or redesigning an entire prompting pipeline is a disguised architecture decision and belongs in `build-examples/` or `architectures/`, not here.

## Quick-start: highest impact tips in this phase

- [Separate System Rules From Task-Specific Instructions](./separate-system-and-task-prompts.md) — keep stable policy and variable task content in distinct message roles
- [Add Few-Shot Examples for Edge Cases, Not Just the Happy Path](./add-output-examples-for-edge-cases.md) — demonstrate edge-case handling instead of relying on generalization
- [Constrain Critical Outputs With a JSON Schema, Not Prose Instructions](./use-json-schema-for-outputs.md) — use native schema-constrained decoding for machine-parsed outputs

## Tips in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Prompting in This Phase

### Recently Added

- [Classify Known and Unknown Questions Before Stating the Closed-Book Answer](./classify-known-vs-unknown-questions-before-stating-the-closed-book-answer.md)
- [Route Long Local-Context Prompts to Retrieval or Cloud](./route-long-local-context-prompts-to-retrieval-or-cloud.md)
- [Separate Search Hunches From Retrieved Evidence in the Prompt](./separate-search-hunches-from-retrieved-evidence.md)
- [Ask for SEARCH/REPLACE Blocks for Code Edits](./ask-for-search-replace-blocks-for-code-edits.md)
- [Ask the Model to Critique and Rewrite Your Prompt](./ask-the-model-to-critique-and-rewrite-your-prompt.md)
- [Avoid Assistant Prefill on Newer Claude Models](./avoid-assistant-prefill-on-newer-claude-models.md)
- [Do Not Request Step-by-Step Reasoning From Reasoning Models](./do-not-request-step-by-step-reasoning-from-reasoning-models.md)
- [Keep Provider Reasoning Items Instead of Pasting Visible CoT](./keep-provider-reasoning-items-instead-of-pasting-visible-cot.md)
- [Keep Real Role Messages Instead of Flattening the Transcript](./keep-real-role-messages-instead-of-flattening-the-transcript.md)
- [Put Stable Prompt Prefix First for Cache Hits](./put-stable-prompt-prefix-first-for-cache-hits.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Add Few-Shot Examples for Edge Cases, Not Just the Happy Path](./add-output-examples-for-edge-cases.md) — 
- [Instruct the Model to Ask for Missing Inputs Instead of Guessing](./ask-for-missing-inputs-before-solving.md) — 
- [Ask for Supporting Quotes Before Answers in RAG Prompts](./ask-for-quotes-before-answers-in-rag-prompts.md) — 
- [Ask for SEARCH/REPLACE Blocks for Code Edits](./ask-for-search-replace-blocks-for-code-edits.md) — 
- [Ask the Model to Critique and Rewrite Your Prompt](./ask-the-model-to-critique-and-rewrite-your-prompt.md) — 
- [Avoid Assistant Prefill on Newer Claude Models](./avoid-assistant-prefill-on-newer-claude-models.md) — 
- [Classify Known and Unknown Questions Before Stating the Closed-Book Answer](./classify-known-vs-unknown-questions-before-stating-the-closed-book-answer.md) — 
- [Do Not Request Step-by-Step Reasoning From Reasoning Models](./do-not-request-step-by-step-reasoning-from-reasoning-models.md) — 
- [Give Compaction Explicit Keep and Drop Instructions](./give-compaction-explicit-keep-and-drop-instructions.md) — 
- [Keep Provider Reasoning Items Instead of Pasting Visible CoT](./keep-provider-reasoning-items-instead-of-pasting-visible-cot.md) — 
- [Keep Real Role Messages Instead of Flattening the Transcript](./keep-real-role-messages-instead-of-flattening-the-transcript.md) — 
- [Name the Audience Explicitly in the Prompt](./name-the-audience-in-the-prompt.md) — 
- [Order Few-Shot Examples by Similarity to the Actual Task](./order-few-shot-examples-by-similarity.md) — 
- [Pin Model Versions in Prompt Regression Tests](./pin-model-versions-in-prompt-regression-tests.md) — 
- [Put Procedures in Skills and Hard Limits in Tools](./put-procedures-in-skills-and-hard-limits-in-tools.md) — 
- [Put Stable Prompt Prefix First for Cache Hits](./put-stable-prompt-prefix-first-for-cache-hits.md) — 
- [Place Task Inputs After Stable Instructions, Not Before](./put-task-inputs-after-instructions.md) — 
- [Rank Context Sections by Expected Usefulness, Not Chronology](./rank-context-by-expected-usefulness.md) — 
- [Require an Explicit Abstention Branch With Evidence](./require-an-explicit-abstention-branch-with-evidence.md) — 
- [Reserve Output Token Budget Before Filling Context With Input](./reserve-output-tokens-before-adding-context.md) — 
- [Route Long Local-Context Prompts to Retrieval or Cloud](./route-long-local-context-prompts-to-retrieval-or-cloud.md) — 
- [Separate Search Hunches From Retrieved Evidence in the Prompt](./separate-search-hunches-from-retrieved-evidence.md) — 
- [Separate System Rules From Task-Specific Instructions](./separate-system-and-task-prompts.md) — 
- [Separate User Content From System Instructions With Roles and Delimiters](./separate-user-content-from-system-instructions.md) — 
- [Set Strict Undefined Variables in Prompt Templates](./set-strict-undefined-variables-in-prompt-templates.md) — 
- [Set Temperature by the Cost of Being Wrong, Not a Generic Default](./set-temperature-by-decision-risk.md) — 
- [Split Long Tasks Into Chained Prompts With Validation Gates](./split-long-tasks-into-chained-prompts-with-validation-gates.md) — 
- [Start Coding-Agent Sessions With the Test Command and Red-Green TDD](./start-coding-agent-sessions-with-test-command-and-red-green-tdd.md) — 
- [Start a New Session for Each New Task](./start-new-session-for-each-new-task.md) — 
- [State Negative Constraints as Testable Rules, Not Vague Warnings](./state-negative-constraints-as-testable-rules.md) — 
- [Store Prompts With Explicit Release Version Identifiers](./store-prompts-with-release-versions.md) — 
- [Summarize Repeated or Stale Conversation Blocks Instead of Repeating Them Verbatim](./summarize-repeated-conversation-blocks.md) — 
- [Test Every Skill Against Every Model You Deploy](./test-every-skill-against-every-model-you-deploy.md) — 
- [Allocate a Fixed Token Budget to Each Prompt Section](./use-context-budgets-per-section.md) — 
- [Wrap Retrieved Context in Explicit Delimiters](./use-delimiters-around-retrieved-context.md) — 
- [Request JSON Only When a Parser Will Consume the Output](./use-json-only-for-machine-parsed-outputs.md) — 
- [Constrain Critical Outputs With a JSON Schema, Not Prose Instructions](./use-json-schema-for-outputs.md) — 
- [Use Three to Five Diverse Few-Shot Examples](./use-three-to-five-diverse-few-shot-examples.md) — 
- [Wrap Long Prompt Sections in XML Tags for Clear Parsing](./use-xml-tags-for-long-prompt-sections.md) — 
- [Version System Prompts With the Same Discipline as Application Code](./version-system-prompts-like-code.md) — 
- [Wrap Prompt Data in XML Tags After Escaping Markup](./wrap-prompt-data-in-xml-tags-after-escaping-markup.md) — 
- [Write Prompt Templates That Do Not Crash on JSON Braces](./write-prompt-templates-that-do-not-crash-on-json-braces.md) — 
- [Write Skill Descriptions as Explicit Trigger Conditions](./write-skill-descriptions-as-explicit-trigger-conditions.md) — 
- [Write System Prompts at the Right Altitude](./write-system-prompts-at-the-right-altitude.md) — 
