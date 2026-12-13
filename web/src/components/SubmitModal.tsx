import React, { useState, useRef, useEffect, useMemo } from 'react';
import { X, Send, Sparkles, Check, GitPullRequest } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import submissionSchema from '../../../schemas/submission.schema.json';

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Submissions become real GitHub issues via the repo's add-project issue
// form, OR a prefilled contributor PR via GitHub's new-file editor — the
// PR path hands editorial a draft file that CI validates against
// tool.schema.json (the browser only validates the small submission
// schema: schemas/submission.schema.json).
const ISSUE_TEMPLATE_URL = 'https://github.com/knarayanareddy/AI-Arsenal/issues/new';
const REPO_NEW_FILE_URL = 'https://github.com/knarayanareddy/AI-Arsenal/new/main';
const CATEGORY_TO_TEMPLATE: Record<string, string> = {
  'Inference & Serving': 'llms',
  'Autonomous Agents': 'agents',
  'RAG & Vector Retrieval': 'rag',
  'Fine-Tuning & Training': 'tooling',
  'Evals & Guardrails': 'evaluation',
  'Multimodal & Vision': 'multimodal',
};
// Where a draft for each category lands in content/tools/ (matches the
// phase enum in schemas/tool.schema.json) and its first job hint.
const CATEGORY_TO_TARGET: Record<string, { phase: string; job: string }> = {
  'Inference & Serving': { phase: 'serving-and-deployment', job: 'production-serving' },
  'Autonomous Agents': { phase: 'orchestration', job: 'orchestration' },
  'RAG & Vector Retrieval': { phase: 'data-ingestion', job: 'vector-search' },
  'Fine-Tuning & Training': { phase: 'model-layer', job: 'fine-tuning' },
  'Evals & Guardrails': { phase: 'evaluation-and-observability', job: 'evaluation' },
  'Multimodal & Vision': { phase: 'model-layer', job: 'prototyping' },
};

/** Same rule as scripts/scaffold.js slugify (locked by SubmitModal.test.tsx). */
export function slugify(value: string): string {
  return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Verbatim copy of templates/tool-entry.md — the test suite asserts the
// substitutions below keep it in sync with that file.
const TOOL_TEMPLATE = `---
id: "example-tool"
name: "Example Tool"
type: "tool"
job:
  - evaluation
description: "One sentence description, max 160 characters"
url: "https://example.com"
cost_model: "freemium"
pricing_detail: "Describe pricing in one concise sentence"
tags:
  - evaluation
maturity: "production"
stack:
  - python
free_tier: true
free_tier_limits: "Describe limits"
self_hostable: false
open_source: false
source_url: null
docs_url: "https://example.com/docs"
github_url: null
alternatives: []
integrates_with: []
added_date: "2026-06-13"
last_reviewed: "2026-06-13"
added_by: "github-username"
reviewed_by: null
verdict: "recommended"
verdict_rationale: "One sentence why"
status: "active"
phase: "evaluation-and-observability"
audience:
  - production
best_when:
  - "Specific condition when this tool is the right choice — not a feature description"
avoid_when:
  - "Specific condition when to avoid this tool — not a feature description"
---

## Overview

## Why It's in the Arsenal

## Key Features

- Feature one with specifics
- Feature two with specifics

## Architecture / How It Works

## Getting Started

\`\`\`bash
# Minimal working example
\`\`\`

## Use Cases

1. **Scenario**: When you need X and Y is true
2. **Scenario**: When building Z type of system

## Strengths

- Strength one
- Strength two

## Limitations / When NOT to Use

- Limitation one
- Limitation two

## Integration Patterns

## Resources

- [Official Docs](https://example.com/docs)

## Buzz & Reception

---
*Last reviewed: 2026-06-13 by @github-username*

`;

export interface SubmissionFields {
  name: string;
  url: string;
  github: string;
  category: string;
  description: string;
}

/** Fill the tool template with the submitter's facts. Editorial fields
 *  (verdict, best_when, avoid_when, …) stay as template placeholders —
 *  the form never invents review conclusions. */
export function buildDraftContent(fields: SubmissionFields, today: string): string {
  const target = CATEGORY_TO_TARGET[fields.category] ?? CATEGORY_TO_TARGET['Inference & Serving'];
  const id = slugify(fields.name);
  const cleanUrl = fields.url.trim().replace(/\/+$/, '');
  return TOOL_TEMPLATE.split('\n')
    .map((line) => {
      if (line.startsWith('id: ')) return `id: "${id}"`;
      if (line.startsWith('name: ')) return `name: "${fields.name.trim()}"`;
      if (line.startsWith('description: ')) return `description: "${fields.description.trim().replace(/"/g, "'")}"`;
      if (line.startsWith('url: ')) return `url: "${cleanUrl}"`;
      if (line.startsWith('docs_url: ')) return `docs_url: "${cleanUrl}/docs"`;
      if (line.startsWith('added_date: ') || line.startsWith('last_reviewed: ')) return `${line.slice(0, line.indexOf(': ') + 2)}"${today}"`;
      if (line.startsWith('added_by: ')) return `added_by: "${fields.github}"`;
      if (line.startsWith('phase: ')) return `phase: "${target.phase}"`;
      if (line.startsWith('  - evaluation')) return `  - ${target.job}`;
      if (line.startsWith('*Last reviewed: ')) return `*Last reviewed: ${today} by @${fields.github}*`;
      return line;
    })
    .join('\n');
}

export function buildPrUrl(filename: string, content: string): string {
  const params = new URLSearchParams({ filename, value: content });
  return `${REPO_NEW_FILE_URL}?${params.toString()}`;
}

export const SubmitModal: React.FC<SubmitModalProps> = ({ isOpen, onClose }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  useFocusTrap(rootRef, isOpen);
  const [opened, setOpened] = useState<'pr' | 'issue' | null>(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [github, setGithub] = useState('');
  const [category, setCategory] = useState('Inference & Serving');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validator, setValidator] = useState<((data: unknown) => boolean) | null>(null);

  // Compile the submission schema once (ajv is code-split out of the main
  // bundle; until it lands, required/length checks below still gate submit).
  useEffect(() => {
    if (!isOpen) return; // compile lazily — the schema never loads for closed modals
    let alive = true;
    import('ajv').then(({ default: Ajv }) => {
      if (!alive) return;
      // strict:false — repo schemas carry x-schema-version/x-migration-note
      // vendor keywords (all schemas/*.json do); ajv strict mode rejects them.
      const ajv = new Ajv({ allErrors: true, strict: false });
      setValidator(() => ajv.compile(submissionSchema));
    }).catch(() => {/* validator stays null — HTML attrs still gate */});
    return () => { alive = false; };
  }, [isOpen]);

  const fields = useMemo<SubmissionFields>(
    () => ({ name, url, github, category, description }),
    [name, url, github, category, description]
  );

  const validate = (f: SubmissionFields): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (f.name.trim().length < 2) errs.name = 'Give the resource a name (2+ characters).';
    if (!/^https?:\/\/[^\s/$.?#][^\s]*$/.test(f.url.trim())) errs.url = 'Use a full http(s) URL.';
    if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(f.github.trim()))
      errs.github = 'Your GitHub username (letters, digits, hyphens).';
    if (f.description.trim().length < 10) errs.description = 'Describe it in 10+ characters.';
    if (f.description.trim().length > 500) errs.description = 'Keep it under 500 characters.';
    if (validator) {
      const ok = validator({ ...f, name: f.name.trim(), url: f.url.trim(), github: f.github.trim(), description: f.description.trim() });
      if (!ok && !Object.keys(errs).length) errs.name = 'Submission does not match schemas/submission.schema.json.';
    }
    return errs;
  };

  const currentErrors = validate(fields);
  const isValid = Object.keys(currentErrors).length === 0;

  if (!isOpen) return null;

  const reset = () => {
    setOpened(null);
    setName('');
    setUrl('');
    setGithub('');
    setDescription('');
    setErrors({});
  };

  const finish = (kind: 'pr' | 'issue') => {
    setOpened(kind);
    setTimeout(() => {
      reset();
      onClose();
    }, 4500);
  };

  const handlePr = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const today = new Date().toISOString().slice(0, 10);
    const id = slugify(name);
    const target = CATEGORY_TO_TARGET[category] ?? CATEGORY_TO_TARGET['Inference & Serving'];
    const content = buildDraftContent(fields, today);
    window.open(buildPrUrl(`content/tools/${target.phase}/${id}.md`, content), '_blank', 'noopener,noreferrer');
    finish('pr');
  };

  const handleIssue = () => {
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const params = new URLSearchParams({
      template: 'add-project.yml',
      title: `[PROJECT] ${name}`,
      'project-name': name,
      'github-url': url,
      description,
    });
    const mappedCategory = CATEGORY_TO_TEMPLATE[category];
    if (mappedCategory) params.set('category', mappedCategory);
    window.open(`${ISSUE_TEMPLATE_URL}?${params.toString()}`, '_blank', 'noopener,noreferrer');
    finish('issue');
  };

  // Live messages: show a field's error as soon as it has a (non-empty)
  // value that fails validation, or after a submit attempt flagged it.
  const err = (field: string) => {
    const message =
      errors[field] ||
      (String((fields as unknown as Record<string, string>)[field] ?? '').trim() ? currentErrors[field] : undefined);
    return message ? (
      <p role="alert" className="text-[12px] text-rose-600 dark:text-rose-400 mt-1">
        {message}
      </p>
    ) : null;
  };

  const inputClass =
    'w-full px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-[13px] focus:outline-hidden focus:border-sky-500';

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Submit a resource"
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div className="w-full max-w-md bg-white dark:bg-[#0f1016] rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 p-6 relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close submit dialog"
          className="absolute top-4 right-4 text-dim hover:text-neutral-700 dark:hover:text-neutral-200"
        >
          <X className="size-4" />
        </button>

        {opened ? (
          <div className="py-8 text-center space-y-3">
            <div className="size-12 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <Check className="size-6" />
            </div>
            <h3 className="text-[17px] font-bold text-neutral-900 dark:text-neutral-100">
              {opened === 'pr' ? 'Draft PR file opened' : 'GitHub issue form opened'}
            </h3>
            <p className="text-[13px] text-muted max-w-xs mx-auto">
              {opened === 'pr' ? (
                <>
                  Commit the prefilled draft on the new tab — CI validates it against the entry
                  schemas; editorial completes the review fields.
                </>
              ) : (
                <>
                  Finish filling in the required fields (maturity, why it belongs) in the new tab.
                  Submissions land as issues labeled <span className="font-mono text-[13px]">needs-review</span>.
                </>
              )}
            </p>
          </div>
        ) : (
          <form onSubmit={handlePr} className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[13px] font-mono uppercase bg-sky-50 dark:bg-sky-950 text-sky-800 dark:text-sky-400 border border-sky-200 dark:border-sky-800 mb-1.5">
                <Sparkles className="size-3" />
                <span>Submit to Catalog</span>
              </div>
              <h3 className="text-[17px] font-bold text-neutral-900 dark:text-neutral-100">
                Submit an AI Resource
              </h3>
              <p className="text-[13px] text-muted mt-0.5">
                Open a draft PR (prefilled file) or a GitHub issue — nothing publishes automatically.
              </p>
            </div>

            <div className="space-y-3 text-[13px]">
              <div>
                <label className="block text-ink-2 dark:text-neutral-300 font-medium mb-1" htmlFor="submit-name">
                  Resource Name
                </label>
                <input
                  id="submit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. SGLang, DeepSeek-R1, DSPy"
                  className={inputClass}
                />
                {err('name')}
              </div>

              <div>
                <label className="block text-ink-2 dark:text-neutral-300 font-medium mb-1" htmlFor="submit-url">
                  GitHub or Official URL
                </label>
                <input
                  id="submit-url"
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className={inputClass}
                />
                {err('url')}
              </div>

              <div>
                <label className="block text-ink-2 dark:text-neutral-300 font-medium mb-1" htmlFor="submit-github">
                  Your GitHub Username
                </label>
                <input
                  id="submit-github"
                  type="text"
                  required
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="for added_by and PR attribution"
                  className={inputClass}
                />
                {err('github')}
              </div>

              <div>
                <label className="block text-ink-2 dark:text-neutral-300 font-medium mb-1" htmlFor="submit-category">
                  Category
                </label>
                <select
                  id="submit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                >
                  <option value="Inference & Serving">Inference & Serving</option>
                  <option value="Autonomous Agents">Autonomous Agents</option>
                  <option value="RAG & Vector Retrieval">RAG & Vector Retrieval</option>
                  <option value="Fine-Tuning & Training">Fine-Tuning & Training</option>
                  <option value="Evals & Guardrails">Evals & Guardrails</option>
                  <option value="Multimodal & Vision">Multimodal & Vision</option>
                </select>
              </div>

              <div>
                <label className="block text-ink-2 dark:text-neutral-300 font-medium mb-1" htmlFor="submit-description">
                  One-Line Description
                </label>
                <textarea
                  id="submit-description"
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What makes this resource essential for production AI builders?"
                  className={inputClass}
                />
                {err('description')}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg text-muted dark:text-neutral-400 hover:text-neutral-900 text-[13px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleIssue}
                disabled={!isValid}
                className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-medium text-[13px] hover:bg-neutral-50 dark:hover:bg-neutral-900 flex items-center gap-1.5 disabled:opacity-50"
              >
                <Send className="size-3" />
                <span>Open issue</span>
              </button>
              <button
                type="submit"
                disabled={!isValid}
                className="px-4 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-medium text-[13px] hover:bg-neutral-800 dark:hover:bg-neutral-100 flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
              >
                <GitPullRequest className="size-3" />
                <span>Open PR draft</span>
              </button>
            </div>
            {!isValid && Object.keys(currentErrors).length > 0 && (
              <p className="text-[12px] text-muted text-right">
                Fix the highlighted fields to enable both actions.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
