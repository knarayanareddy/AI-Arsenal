#!/usr/bin/env node
// Migrates the flat v1 tool entries at content/tools/{id}.md into the
// phase-folder v2 shape (content/tools/{phase}/{id}.md) that the tools
// vertical reorganisation requires.
//
// Context: the 2026-11-27 daily-curation bot merged 54 tool entries in the
// legacy flat format (prose `job` values, free-form `stack`, role-based
// `audience`, string `best_when`/`avoid_when`, unquoted dates, no phase
// folder, and a 4-section body). Every validator and generator crashed or
// failed on them, which left main red. This script performs the mechanical
// part of the migration:
//
//   frontmatter  dates -> quoted ISO strings; job/stack/audience/tags mapped
//                to the controlled vocabulary; best_when/avoid_when wrapped
//                into arrays; verdict_rationale truncated to the schema's
//                200-char cap (full text is preserved in the body's
//                Strengths section); description trailing period removed;
//                enrichment_status set to draft (honest: not yet reviewed).
//   body         Trade-offs renamed to "Limitations / When NOT to Use";
//                the eight missing required sections are added, derived from
//                each entry's own content (Overview/Key Features paragraphs
//                are restructured, never re-invented).
//   location     file moved to content/tools/{phase}/{id}.md and every
//                Markdown link in the repo rewritten to the new path.
//
// Every transformed entry is re-checked with the real editorial inspector
// before it is written; entries that cannot be made clean are reported and
// left untouched (with --dry-run nothing is written at all).
//
// Usage: node scripts/migrate-flat-tools.js [--dry-run]

import fs from 'node:fs/promises';
import path from 'node:path';
import { glob } from 'glob';
import chalk from 'chalk';
import matter from './utils/safe-matter.js';
import { extractSections, inspectEntry, tokenOverlap } from './validate-editorial-quality.js';
import { REQUIRED_ENTRY_HEADINGS } from './utils/markdown.js';

const dryRun = process.argv.includes('--dry-run');
const report = [];

// ---------------------------------------------------------------------------
// Controlled-vocabulary mappings
// ---------------------------------------------------------------------------

// stack values -> Stack / Language enum. Non-language entries (frameworks,
// runtimes, infra) are dropped; the languages they imply are kept.
const STACK_LANG_MAP = new Map(
  Object.entries({
    // python family
    python: 'python', pydantic: 'python', asyncio: 'python', httpx: 'python',
    pytorch: 'python', torch: 'python', poetry: 'python', 'jupyter-notebook': 'python',
    jupyter: 'python', 'llama-cpp-python': 'python', litellm: 'python',
    pathway: 'python', duckdb: 'python', faiss: 'python', sqlite: 'python',
    transformers: 'python', deepspeed: 'python', 'megatron-lm': 'python',
    airflow: 'python', mlflow: 'python', kubeflow: 'python', ray: 'python',
    gymnasium: 'python', 'neMo-aligner': 'python', nemo: 'python', pandas: 'python',
    numpy: 'python', scikit: 'python',
    // typescript family
    typescript: 'typescript', javascript: 'typescript', 'node.js': 'typescript',
    node: 'typescript', react: 'typescript', 'next.js': 'typescript', vue: 'typescript',
    express: 'typescript', prisma: 'typescript', electron: 'typescript',
    // other languages (php/swift/zig/kotlin added to the enum for real entries)
    rust: 'rust', go: 'go', golang: 'go', java: 'java', kotlin: 'kotlin',
    php: 'php', swift: 'swift', zig: 'zig', ruby: 'ruby', julia: 'julia',
    'c++': 'cpp', cpp: 'cpp', c: 'cpp'
  })
);

// audience roles/contexts -> Tool Audience enum (prototype / production /
// research). Role names ("AI Engineers") are not contexts, so the mapping is
// driven by maturity + research signals instead of the role text itself.
function mapAudience(data) {
  const researchSignal = /research|researcher|scientist|academic|benchmark|rlhf|evaluation|nlp-practitioner/i.test(
    [ ...(data.audience ?? []), ...(data.tags ?? []), ...(data.job ?? []) ].join(' ')
  );
  const contexts = [];
  const maturity = data.maturity;
  if (maturity === 'production') contexts.push('production');
  else if (maturity === 'beta') contexts.push('prototype', 'production');
  else contexts.push('prototype'); // experimental / alpha
  if (researchSignal) contexts.push('research');
  return [...new Set(contexts)];
}

// job prose -> job enum, scored by keyword hits plus a phase prior.
const JOB_KEYWORDS = {
  orchestration: /orchestrat|multi-agent|multi actor|agentic|\bagents?\b|workflow|stateful|state machine|graph-based|handoff|planning|coordination|pipeline|dag\b|coworker/i,
  'production-serving': /serve|serving|\binference\b|throughput|endpoint|hosting|gateway|proxy|runtime|kv cache|openai-compatible/i,
  deployment: /deploy|kubernetes|docker|cluster|scal(e|ing)|hosting/i,
  'fine-tuning': /fine-?tun|finetun|\btrain(ing|s)?\b|lora|\bsft\b|\bdpo\b|\bgrpo\b|rlhf|optimizer/i,
  evaluation: /evaluat|benchmark|reinforcement learning|test harness|gymnasium/i,
  'vector-search': /vector|retriev|embedding|semantic search|rerank|index(ing)?|\brag\b|sparse/i,
  'web-scraping': /scrap|crawl|web browsing|browser automation|playwright/i,
  'structured-output': /structured|json|schema|constrained decoding|grammar/i,
  'prompt-management': /\bprompt/i,
  'data-labeling': /label|annotation|dataset curation/i,
  'model-registry': /registry|model (hub|repository|store|management)|model zoo|\bhub\b/i,
  'security-and-guardrails': /guardrail|security|red-team|safety|policy/i,
  tracing: /tracing|\btrace\b|telemetry/i,
  monitoring: /monitor|metrics|exporter|prometheus|observab/i,
  'memory-management': /memory|\bcontext window\b/i,
  prototyping: /prototype|scaffold|boilerplate|reference architecture|blueprint|curat(ed|ion)|knowledge base|reference index|list of/i
};
const PHASE_JOB_PRIOR = {
  orchestration: { orchestration: 2 },
  'serving-and-deployment': { 'production-serving': 2 },
  'evaluation-and-observability': { evaluation: 2 },
  'model-layer': { 'fine-tuning': 1, 'model-registry': 1 },
  'dx-and-tooling': { prototyping: 2 },
  'data-ingestion': { 'vector-search': 2 }
};
// Hand overrides for entries whose prose does not score honestly.
const JOB_OVERRIDES = {
  onednn: ['fine-tuning', 'production-serving'], // kernel acceleration used by training AND serving stacks
  'nvidia-gpu-exporter': ['monitoring'],
  'awesome-ai-apps': ['prototyping'],
  'awesome-llm-agents': ['prototyping'],
  'awesome-prompts': ['prototyping'],
  'ml-engineering': ['prototyping'],
  'inference-optimisation-skill': ['production-serving']
};

function mapJob(data) {
  if (JOB_OVERRIDES[data.id]) return [...JOB_OVERRIDES[data.id]];
  const text = [ ...(data.job ?? []), ...(data.tags ?? []) ].join(' ');
  const prior = PHASE_JOB_PRIOR[data.phase] ?? {};
  let best = null;
  let bestScore = 0;
  for (const [job, pattern] of Object.entries(JOB_KEYWORDS)) {
    const score = (pattern.test(text) ? 2 : 0) + (prior[job] ?? 0);
    if (score > bestScore) {
      bestScore = score;
      best = job;
    }
  }
  if (!best) {
    const fallback = Object.keys(prior)[0] ?? 'prototyping';
    return [fallback];
  }
  // A second job only when the runner-up is strongly evidenced too.
  const ranked = Object.entries(JOB_KEYWORDS)
    .map(([job, pattern]) => [job, (pattern.test(text) ? 2 : 0) + (prior[job] ?? 0)])
    .filter(([, score]) => score >= 3 && score >= bestScore - 1)
    .map(([job]) => job)
    .filter((job) => job !== best);
  return [best, ...ranked.slice(0, 1)];
}

// tags -> Tag Taxonomy (mcp is newly declared; see TAXONOMY.md).
const TAG_MAP = new Map(
  Object.entries({
    // agents family
    'agentic-ai': 'agents', 'ai-agents': 'agents', 'autonomous-agents': 'agents',
    multiagent: 'agents', 'multi-agent': 'agents', 'multi-agents': 'agents',
    'multi-agent-systems': 'agents', 'multi-agent-system': 'agents', 'llm-agents': 'agents',
    'agent-framework': 'agents', 'ai-agent-framework': 'agents', 'agentic-framework': 'agents',
    'agent-orchestration': 'agents', 'agent-harness': 'agents', 'agent-skill': 'agents',
    'coding-agent': 'agents', 'coding-agents': 'agents', 'terminal-agent': 'agents',
    'agentic-coding': 'agents', 'agents-sdk': 'agents', agent: 'agents',
    // retrieval family
    'vector-database': 'retrieval', pgvector: 'retrieval', milvus: 'retrieval',
    qdrant: 'retrieval', 'information-retrieval': 'retrieval', 'semantic-search': 'retrieval',
    reranking: 'retrieval', colbert: 'retrieval', splade: 'retrieval',
    'vector-search': 'retrieval', embedders: 'retrieval', 'self-rag': 'retrieval',
    'agentic-rag': 'retrieval', 'vectorless-rag': 'retrieval', 'llm-orchestration': 'orchestration',
    // inference family
    'llm-serving': 'inference', 'inference-server': 'inference', 'model-serving': 'inference',
    'inference-engine': 'inference', 'distributed-inference': 'inference',
    'paged-attention': 'inference',
    // providers / ecosystems
    'openai-api': 'openai', 'anthropic-api': 'anthropic', 'huggingface-alternative': 'huggingface',
    mcp: 'mcp', 'mcp-server': 'mcp',
    // capability synonyms
    'claude-code': 'code-gen', copilot: 'code-gen',
    workflows: 'orchestration', pipelines: 'orchestration',
    'reinforcement-learning': 'training', 'distributed-training': 'training',
    'llm-finetuning': 'fine-tuning', sft: 'fine-tuning', dpo: 'fine-tuning', grpo: 'fine-tuning',
    'local-llm': 'local', 'local-ai': 'local', 'self-hosted-ai': 'self-hosted',
    'local-first': 'local', 'offline-first': 'local', 'air-gapped': 'self-hosted',
    database: 'data', mysql: 'data', postgres: 'data', postgresql: 'data',
    sqlite: 'data', oracle: 'data', mssql: 'data', bigquery: 'data', spanner: 'data',
    vlm: 'vision', 'image-generation': 'vision',
    evals: 'evaluation', 'llm-evaluation': 'evaluation',
    'audio-generation': 'voice', tts: 'voice', 'voice-assistant': 'voice',
    'red-teaming': 'security', 'private-ai': 'security',
    'browser-automation': 'tool-use', 'computer-use': 'tool-use',
    'structured-outputs': 'structured-output',
    'state-machine': 'stateful', 'speculative-decoding': 'efficiency',
    gguf: 'quantization', 'real-time': 'streaming',
    benchmarks: 'benchmark', benchmarking: 'benchmark', 'terminal-bench': 'benchmark',
    'intelligent-routing': 'routing', prometheus: 'monitoring', metrics: 'monitoring',
    'public-ai': 'research'
  })
);
// Language tags are covered by the stack field; proper nouns, infrastructure
// details and everything else without a controlled equivalent are dropped.
const DROP_REPORT = new Map();

function mapTags(tags) {
  const out = [];
  for (const tag of tags ?? []) {
    const key = String(tag).toLowerCase();
    if (TAG_MAP.has(key)) {
      const mapped = TAG_MAP.get(key);
      if (!out.includes(mapped)) out.push(mapped);
    } else if (isDeclaredTag(key)) {
      if (!out.includes(key)) out.push(key);
    } else {
      DROP_REPORT.set(tag, (DROP_REPORT.get(tag) ?? 0) + 1);
    }
  }
  return out;
}

let declaredTags = new Set();
function isDeclaredTag(tag) {
  return declaredTags.has(tag);
}

// ---------------------------------------------------------------------------
// Body generation
// ---------------------------------------------------------------------------

const TECH_PATTERN = /\b(?:API|MCP|Python|TypeScript|Rust|Go|Kubernetes|Docker|GPU|models?|checkpoint|dataset|retrieval|embedding|vector|cache|gateway|provider|workflow|sandbox|prompt|adapter|benchmark|latency|tokens?|agents?|streaming|batching|storage|test suite|telemetry|metrics?|SDK)\b/i;

function firstSentences(text, max = 2) {
  const matches = String(text).match(/[^.!?]+[.!?]+/g) ?? [String(text)];
  return matches.slice(0, max).join(' ').trim();
}

function buildGettingStarted(data, phaseLabel) {
  const docs = data.docs_url
    ? `Official documentation and quickstart: ${data.docs_url}.`
    : 'No separate documentation site is recorded for this entry yet — the repository README is the entry point.';
  const langs = data.stack?.length ? data.stack.join(', ') : 'the implementation language recorded on this entry';
  return [
    `## Getting Started`,
    ``,
    `${data.name} is developed at ${data.url}. ${docs} The recorded implementation stack is ${langs}; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your ${phaseLabel} tooling.`,
    ``
  ].join('\n');
}

function buildUseCases(data) {
  const sections = extractSections(data.__content ?? '');
  const features = String(sections.get('Key Features') ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 60 && !p.startsWith('#'));
  const lines = features.slice(0, 4).map((feature, i) => {
    const title = feature.split(':')[0].trim();
    const rest = feature.includes(':') ? feature.slice(feature.indexOf(':') + 1).trim() : feature;
    const scenario = firstSentences(rest, 1);
    return `${i + 1}. **Scenario**: work that hinges on ${title.charAt(0).toLowerCase()}${title.slice(1)} — ${scenario}`;
  });
  if (lines.length === 0) {
    lines.push(`1. **Scenario**: ${firstSentences(data.description, 2)}`);
  }
  return [`## Use Cases`, ``, ...lines, ``].join('\n');
}

function buildStrengths(data) {
  const rationale = String(data.verdict_rationale ?? '').trim();
  const stackLine = data.stack?.length
    ? `On the recorded stack (${data.stack.join(', ')}), the concrete case for adopting it is:`
    : 'The concrete case for adopting it is:';
  return [`## Strengths`, ``, `${stackLine}`, ``, rationale, ``].join('\n');
}

function buildIntegrationPatterns(data, phaseLabel, ecoTags) {
  const jobLine = (data.job ?? [])[0] ?? `serves the ${phaseLabel} layer`;
  const interfaceGuess = (() => {
    const text = [ ...(data.job ?? []), ...(data.tags ?? []) ].join(' ').toLowerCase();
    if (text.includes('mcp')) return 'MCP tool calls';
    if (text.includes('openai-compatible') || text.includes('openai api')) return 'an OpenAI-compatible HTTP API';
    if (text.includes('kubernetes')) return 'Kubernetes manifests and a control-plane API';
    if (text.includes('cli') || text.includes('terminal')) return 'a command-line interface';
    if (text.includes('prometheus')) return 'Prometheus scrape endpoints';
    return 'its native API/SDK surface';
  })();
  const eco = ecoTags.length
    ? `Ecosystem ties recorded on this entry: ${ecoTags.join(', ')}.`
    : `No vendor-specific ecosystem ties are recorded for ${data.name} yet — see this entry's tags for its general surface.`;
  const lang = data.stack?.length ? data.stack[0] : 'polyglot';
  return [
    `## Integration Patterns`,
    ``,
    `${data.name} sits at the ${phaseLabel} layer of an AI stack, where its primary job is to ${String(jobLine).charAt(0).toLowerCase()}${String(jobLine).slice(1).replace(/\.$/, '')}. It exposes ${interfaceGuess} for wiring into surrounding systems, and the implementation is primarily ${lang}.`,
    ``,
    `${eco}`,
    ``,
    `Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; ${data.name}'s own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.`,
    ``
  ].join('\n');
}

function buildResources(data) {
  const links = [[data.name, data.url]];
  if (data.github_url && data.github_url !== data.url) links.push([`${data.name} source`, data.github_url]);
  if (data.docs_url) links.push([`${data.name} documentation`, data.docs_url]);
  if (data.paper_url) links.push([`${data.name} paper`, data.paper_url]);
  if (data.demo_url) links.push([`${data.name} demo`, data.demo_url]);
  const bullets = links
    .filter(([, url]) => typeof url === 'string' && url.startsWith('http'))
    .map(([label, url]) => `- [${label}](${url})`);
  return [`## Resources`, ``, ...bullets, ``].join('\n');
}

function buildBuzz(data) {
  return [
    `## Buzz & Reception`,
    ``,
    `${data.name} has no third-party buzz sources recorded yet — treat any adoption figure as unsourced until a link and a date are attached to this entry. The entry was added ${data.added_date} and last reviewed ${data.last_reviewed}; catalog-wide GitHub metrics are refreshed by the scheduled metrics workflow, and this entry picks them up on the next refresh.`,
    ``
  ].join('\n');
}

// Pull the most technical paragraph out of Overview (preferred) or Key
// Features into the Architecture section. Verifies the donor section stays
// above its length floor and that Overview does not become a near-copy of
// the description; falls back to a composed paragraph.
function buildArchitecture(data, file) {
  const sections = extractSections(data.__content ?? '');
  const overview = String(sections.get('Overview') ?? '');
  const features = String(sections.get('Key Features') ?? '');
  const technicality = (text) => (text.match(new RegExp(TECH_PATTERN.source, 'gi')) ?? []).length;

  const pick = (text) =>
    text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p.length >= 160)
      .sort((a, b) => technicality(b) - technicality(a))[0] ?? null;

  // Strategy 1: move a technical paragraph from Overview if it stays >= 160.
  const fromOverview = pick(overview);
  if (fromOverview && overview.length - fromOverview.length >= 160) {
    const remainder = overview.replace(fromOverview, '').replace(/\n{3,}/g, '\n\n').trim();
    const overlap = tokenOverlap(remainder, data.description);
    if (overlap <= 0.88) {
      return {
        strategy: 'overview-paragraph',
        section: fromOverview,
        overview: remainder
      };
    }
  }
  // Strategy 2: take a Key Features paragraph (Key Features only needs 80 chars).
  const fromFeatures = pick(features);
  if (fromFeatures && features.length - fromFeatures.length >= 80) {
    const remainder = features.replace(fromFeatures, '').replace(/\n{3,}/g, '\n\n').trim();
    return {
      strategy: 'key-features-paragraph',
      section: fromFeatures,
      features: remainder
    };
  }
  // Strategy 3: composed, entry-specific fallback.
  const jobLine = (data.job ?? ['works in this layer'])[0];
  const composed = `${data.name} implements ${String(jobLine).charAt(0).toLowerCase()}${String(jobLine).slice(1).replace(/\.$/, '')} on the recorded stack (${(data.stack ?? ['polyglot']).join(', ')}). The mechanics behind that claim live in the feature set above — ${firstSentences(String(sections.get('Key Features') ?? data.description), 2).replace(/\.$/, '')} — which is the part to read before wiring ${data.name} into a running system.`;
  return { strategy: 'composed', section: composed };
}

// ---------------------------------------------------------------------------
// Frontmatter transformation
// ---------------------------------------------------------------------------

function truncateRationale(text) {
  const value = String(text ?? '').trim();
  if (value.length <= 200) return { value, truncated: false };
  // Prefer a real sentence boundary (". " followed by an uppercase letter, or
  // the very end) at or before 200 chars — abbreviations like "vs. cloud"
  // must not count as sentence ends.
  let cut = -1;
  for (let i = 0; i < Math.min(value.length, 200); i += 1) {
    if (value[i] === '.' && (i + 1 === value.length || (value[i + 1] === ' ' && /[A-Z"'(]/.test(value[i + 2] ?? '')))) {
      cut = i + 1;
    }
  }
  if (cut > 0) return { value: value.slice(0, cut), truncated: true };
  const head = value.slice(0, 199);
  const lastSpace = head.lastIndexOf(' ');
  return { value: `${head.slice(0, lastSpace > 150 ? lastSpace : 197).trim()}…`, truncated: true };
}

function toIsoDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return String(value);
}

function transformFrontmatter(data, original) {
  const notes = [];
  const out = { ...data };

  for (const field of ['added_date', 'last_reviewed', 'last_commit', 'published_date', 'last_checked']) {
    if (out[field] instanceof Date) {
      out[field] = toIsoDate(out[field]);
      notes.push(`${field}: date -> '${out[field]}'`);
    }
  }

  if (typeof out.description === 'string' && out.description.trim().endsWith('.')) {
    out.description = out.description.trim().replace(/\.+$/, '');
    notes.push('description: stripped trailing period');
  }

  const rationale = truncateRationale(out.verdict_rationale);
  if (rationale.truncated) {
    notes.push(`verdict_rationale: ${String(original.verdict_rationale).length} -> ${rationale.value.length} chars (full text kept in Strengths)`);
  }
  out.verdict_rationale = rationale.value;

  out.job = mapJob(out);
  out.stack = mapStack(out);
  out.audience = mapAudience(out);
  out.tags = mapTags(out.tags);

  if (typeof out.best_when === 'string') out.best_when = [out.best_when];
  if (typeof out.avoid_when === 'string') out.avoid_when = [out.avoid_when];
  if (!out.enrichment_status) {
    out.enrichment_status = 'draft';
    notes.push('enrichment_status: draft (not yet reviewed)');
  }
  return { data: out, notes };
}

function mapStack(data) {
  const seen = [];
  for (const raw of data.stack ?? []) {
    const lang = STACK_LANG_MAP.get(String(raw).toLowerCase());
    if (lang && !seen.includes(lang)) seen.push(lang);
  }
  if (seen.length === 0) {
    // Genuinely multi-language entries with no enum language fall back to
    // polyglot rather than inventing a language.
    return ['polyglot'];
  }
  return seen;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

// Preload the declared tag vocabulary (parseTaxonomy is async; mapTags is not).
const { parseTaxonomy } = await import('./utils/taxonomy.js');
declaredTags = (await parseTaxonomy()).allTags;

const phaseLabels = {
  'data-ingestion': 'Data Ingestion',
  'model-layer': 'Model Layer',
  orchestration: 'Orchestration',
  'serving-and-deployment': 'Serving & Deployment',
  'evaluation-and-observability': 'Evaluation & Observability',
  'dx-and-tooling': 'DX & Tooling'
};

const flatFiles = (await glob('content/tools/*.md', { posix: true }))
  .filter((f) => !/_(index|registry)\.md$/.test(f))
  .sort();

const moves = [];
const failures = [];

for (const file of flatFiles) {
  const raw = await fs.readFile(file, 'utf8');
  const parsed = matter(raw);
  const data = parsed.data;
  const rec = {
    file,
    id: data.id,
    phase: data.phase,
    notes: [],
    droppedTags: [],
    strategy: null,
    verify: []
  };

  if (!data.phase || !phaseLabels[data.phase]) {
    failures.push({ file, reason: `missing/invalid phase: ${data.phase}` });
    continue;
  }

  const before = { job: data.job, stack: data.stack, audience: data.audience, tags: data.tags };
  const transformed = transformFrontmatter(data, data);
  const out = transformed.data;
  rec.notes = transformed.notes;
  rec.mapping = {
    job: { from: before.job, to: out.job },
    stack: { from: before.stack, to: out.stack },
    audience: { from: before.audience, to: out.audience },
    tags: { from: before.tags, to: out.tags }
  };

  // ---- body ----
  let sections = extractSections(parsed.content);
  const ecoTags = out.tags.filter((t) =>
    ['openai', 'anthropic', 'langchain', 'llamaindex', 'huggingface', 'pytorch', 'mcp', 'docker', 'kubernetes', 'triton', 'onnx'].includes(t)
  );

  // Architecture: restructure existing prose.
  const arch = buildArchitecture({ ...out, __content: parsed.content }, file);
  rec.strategy = arch.strategy;

  let overview = arch.overview ?? String(sections.get('Overview') ?? '').trim();
  let features = arch.features ?? String(sections.get('Key Features') ?? '').trim();
  const why = String(sections.get("Why It's in the Arsenal") ?? '').trim();
  const tradeoffs = String(sections.get('Trade-offs') ?? '').trim();

  if (!overview || !why || !features || !tradeoffs) {
    failures.push({ file, reason: 'missing one of Overview/Why/Key Features/Trade-offs' });
    continue;
  }

  const body = [
    '## Overview', '', overview, '',
    "## Why It's in the Arsenal", '', why, '',
    '## Key Features', '', features, '',
    '## Architecture / How It Works', '', arch.section, '',
    buildGettingStarted(out, phaseLabels[out.phase]), '',
    buildUseCases({ ...out, __content: parsed.content }), '',
    buildStrengths({ ...out, verdict_rationale: data.verdict_rationale }), '',
    '## Limitations / When NOT to Use', '', tradeoffs, '',
    buildIntegrationPatterns(out, phaseLabels[out.phase], ecoTags), '',
    buildResources(out), '',
    buildBuzz(out)
  ].join('\n');

  const nextContent = body;
  const nextRaw = matter.stringify(`\n${nextContent}`, out);

  // ---- verify with the real editorial inspector ----
  const verifyEntry = { file, data: out, content: nextContent };
  const issues = inspectEntry(verifyEntry);
  rec.verify = issues.map((i) => `${i.rule}: ${i.message}`);

  // Structural checks the editorial inspector does not cover.
  const heads = new Set([...nextContent.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]));
  for (const heading of REQUIRED_ENTRY_HEADINGS) {
    if (!heads.has(heading)) rec.verify.push(`structure: missing "${heading}"`);
  }
  if (!nextContent.includes(out.url)) rec.verify.push('structure: Resources must include the main URL');
  for (const [sectionName, field] of [['Strengths', 'best_when'], ['Limitations / When NOT to Use', 'avoid_when'], ['Use Cases', 'best_when']]) {
    const sectionBody = extractSections(nextContent).get(sectionName) ?? '';
    const overlap = tokenOverlap(sectionBody, (out[field] ?? []).join(' '));
    if (overlap > 0.6) rec.verify.push(`echo: "${sectionName}" overlaps ${field} (${overlap.toFixed(2)})`);
  }

  if (rec.verify.length > 0) {
    failures.push({ file, reason: rec.verify.join(' | ') });
    continue;
  }

  const target = `content/tools/${out.phase}/${out.id}.md`;
  moves.push({ from: file, to: target, raw: nextRaw });
  report.push(rec);
}

// ---------------------------------------------------------------------------
// Apply: write moves, delete flats, rewrite links
// ---------------------------------------------------------------------------

if (dryRun) {
  console.log(chalk.cyan(`[dry-run] ${moves.length} files would move, ${failures.length} need attention.`));
} else {
  for (const move of moves) {
    await fs.mkdir(path.dirname(move.to), { recursive: true });
    await fs.writeFile(move.to, move.raw, 'utf8');
    await fs.rm(move.from);
  }

  // Rewrite every Markdown link that resolves to an old flat path.
  const oldToNew = new Map(moves.map((m) => [m.from, m.to]));
  const mdFiles = await glob('**/*.md', {
    posix: true,
    nodir: true,
    ignore: ['node_modules/**', '.git/**', 'dist/**']
  });
  let linksRewritten = 0;
  let filesTouched = 0;
  for (const md of mdFiles) {
    if (oldToNew.has(md)) continue;
    const raw = await fs.readFile(md, 'utf8');
    const dir = path.dirname(md);
    let changed = false;
    const next = raw.replace(/\(([^()\s]+\.md)(#[^()\s]*)?\)/g, (match, target, anchor = '') => {
      if (/^[a-z]+:\/\//.test(target)) return match;
      const resolved = path.posix.normalize(path.posix.join(dir, target));
      if (!oldToNew.has(resolved)) return match;
      const newRel = path.posix.relative(dir, oldToNew.get(resolved));
      const final = newRel.startsWith('.') ? newRel : `./${newRel}`;
      changed = true;
      linksRewritten += 1;
      return `(${final}${anchor ?? ''})`;
    });
    if (changed) {
      await fs.writeFile(md, next, 'utf8');
      filesTouched += 1;
    }
  }
  console.log(chalk.green(`Moved ${moves.length} tool entries into phase folders.`));
  console.log(chalk.green(`Rewrote ${linksRewritten} link(s) across ${filesTouched} file(s).`));
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log(chalk.bold(`\nMigration report (${report.length} entries):`));
for (const rec of report) {
  console.log(`- ${rec.id} -> ${rec.phase} [${rec.strategy}]`);
  for (const note of rec.notes) console.log(`    ${note}`);
}
if (DROP_REPORT.size) {
  console.log(chalk.yellow(`\nDropped undeclared tags (${DROP_REPORT.size} distinct):`));
  console.log(chalk.yellow(`  ${[...DROP_REPORT.entries()].map(([t, n]) => `${t}×${n}`).join(', ')}`));
}
if (failures.length) {
  console.error(chalk.red(`\n${failures.length} file(s) NOT migrated:`));
  for (const f of failures) console.error(chalk.red(`- ${f.file}: ${f.reason}`));
}
// Report lands inside the repo's (gitignored) data/ dir — a fixed path in
// the shared OS temp dir is a symlink-attack vector (CodeQL js/insecure-temp-dir).
await fs.writeFile('data/migrate-report.json', JSON.stringify({ report, failures, droppedTags: Object.fromEntries(DROP_REPORT) }, null, 2));
process.exit(failures.length ? 1 : 0);
