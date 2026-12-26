---
id: "set-strict-undefined-variables-in-prompt-templates"
title: "Set Strict Undefined Variables in Prompt Templates"
category: "prompting"
tags:
  - llm
  - structured-output
difficulty: "beginner"
impact: "medium"
time_to_implement: "15 minutes"
phase: prompting
effort: minutes
estimated_time: "~15 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - jinja-prompt-templates
  - production-prompt-rendering
gotchas:
  - "Jinja's default Undefined prints as an empty string, so a missing policy or context variable produces a shorter prompt without an error"
  - "StrictUndefined also raises on boolean tests and iteration, so templates that use optional variables need an explicit default filter or defined check"
metrics: []
related_tips:
  - "write-prompt-templates-that-do-not-crash-on-json-braces"
  - "test-every-skill-against-every-model-you-deploy"
source_url: "https://jinja.palletsprojects.com/en/stable/api/#undefined-types"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Jinja undefined-type docs and Adam Johnson Django/Jinja guide (https://adamj.eu/tech/2022/03/30/how-to-make-django-error-for-undefined-template-variables): default Undefined prints empty; StrictUndefined raises. No runtime test run."
---

## What & Why

Jinja's default `Undefined` prints as an empty string. A prompt template that references `{{ policy }}` or `{{ retrieved_context }}` still renders when a caller forgets to pass that variable, sending a silently truncated prompt to the model. Setting `undefined=StrictUndefined` turns that missing input into a render-time error before the API call.

## Before / After

**Before:**

```python
from jinja2 import Template
t = Template("Policy: {{ policy }}\nQuestion: {{ question }}")
prompt = t.render(question="Can I get a refund?")
# Missing policy renders as an empty string.
```

**After:**

```python
from jinja2 import Environment, StrictUndefined
env = Environment(undefined=StrictUndefined)
t = env.from_string(
    "Policy: {{ policy }}\nQuestion: {{ question }}"
)
prompt = t.render(question="Can I get a refund?")
# jinja2.exceptions.UndefinedError: 'policy' is undefined
try:
    render_prompt(env, template, payload)
except UndefinedError as exc:
    raise PromptInputError(str(exc))
```

## Implementation

Configure the Jinja environment with `StrictUndefined` for prompt rendering. Pass a fully built context object from the caller and translate `UndefinedError` into a request-level error you can log. For intentionally optional fields, use `{{ value | default('') }}` or an explicit `{% if value is defined %}` block so the contract is visible in the template. Add a test per template that omits each required key and expects a failure.

## Gotchas

- A missing variable becomes an empty string by default, so the prompt gets shorter without an error and may look valid in logs.
- `StrictUndefined` raises on `{% if optional %}`, iteration, and comparisons; add `default` filters or defined checks for fields that are truly optional.
- A caller passing `null` is not an undefined variable; validate nullable fields separately if the prompt must reject them.

## When NOT to Apply

- Do not switch to strict rendering on a template whose optional fields intentionally rely on empty-string fallback; add explicit defaults first.
- Skip this when the templating engine already fails hard on missing variables; adding another layer of checks duplicates behaviour.

## Verification

Community-reported: run one render per template with every required key present and with each key removed in turn. The complete payload should render, and each omitted key should raise an `UndefinedError` converted to a clear 4xx error.
