---
id: "write-prompt-templates-that-do-not-crash-on-json-braces"
title: "Write Prompt Templates That Do Not Crash on JSON Braces"
category: "prompting"
tags:
  - llm
  - structured-output
difficulty: "beginner"
impact: "medium"
time_to_implement: "20 minutes"
phase: prompting
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - python-prompt-templates
  - jinja-prompt-templates
gotchas:
  - "Python str.format and f-strings treat every literal brace in a JSON example as a replacement field, producing KeyError or IndexError before the model is called"
  - "Doubling braces is required only for literal template text; user or retrieved values passed as replacement arguments must keep their original single braces"
metrics: []
related_tips:
  - "set-strict-undefined-variables-in-prompt-templates"
  - "use-json-schema-for-outputs"
source_url: "https://docs.python.org/3/library/string.html#format-string-syntax"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Python format-string docs (braces are fields; double them for literals) and LangChain INVALID_PROMPT_INPUT docs (https://docs.langchain.com/oss/python/langchain/errors/INVALID_PROMPT_INPUT) on JSON braces. Behaviour from docs; no runtime test."
---

## What & Why

Prompt templates often include a JSON example for the model to copy. When the template is rendered with Python `str.format` or an f-string, each literal `{` and `}` in that example is parsed as a replacement field. The render raises `KeyError` or `IndexError` before any model call, or misinterprets a JSON key as a variable name. Double the braces in literal template text or choose a templating layer with explicit escaping.

## Before / After

**Before:**

```python
TEMPLATE = '''
Return JSON like {"status": "ok", "detail": "..."}.
Question: {question}
'''
prompt = TEMPLATE.format(question=q)
# KeyError: '"status"'
```

**After:**

```python
TEMPLATE = '''
Return JSON like {{"status": "ok", "detail": "..."}}.
Question: {question}
'''
prompt = TEMPLATE.format(question=q)

def render(template, **values):
    return template.format(**{k: str(v) for k, v in values.items()})
```

## Implementation

Inventory every template that contains JSON, code snippets, or braces in examples. Escape literal braces in the template string, then pass dynamic values through the formatter as arguments so their braces stay untouched. Add a test that renders each template with sample inputs, including one input containing `{"x": 1}`, and asserts that the render succeeds and contains both the JSON example and the raw user text.

## Gotchas

- `str.format` and f-strings both parse literal braces as fields, raising errors or mapping JSON keys to wrong variables.
- Escape braces only in the template text; escaping values passed as arguments corrupts user or retrieved content.
- Jinja templates use `{{ ... }}` for expressions, and their escaping rules differ from Python's, so a JSON example can still collide with template syntax if the example is not wrapped as literal output.
- Review generated templates after model rewrites; a model that adds a new JSON example can reintroduce unescaped braces.

## When NOT to Apply

- Skip brace escaping when the template engine treats template text as literal and substitutes placeholders with a distinct delimiter such as `$name` or `<<variable>>`.
- Do not add a Python formatting pass to a plain prompt string that has no placeholders; a literal JSON prompt should be sent as written.

## Verification

Community-reported: add a unit test that renders every prompt template twice, once with a plain value and once with a value containing braces, and assert that rendering does not raise and the literal JSON example remains intact.
