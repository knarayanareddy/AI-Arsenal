#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import Ajv from 'ajv/dist/2020.js';
import chalk from 'chalk';
import { getEntryFiles, readMarkdown, inferEntryType, expectedIdFromFilename } from './utils/frontmatter.js';
import { getChangedMarkdownFiles, isContentEntryCandidate } from './utils/changed-files.js';

const schemaByType = {
  project: 'project.schema.json',
  tool: 'tool.schema.json',
  paper: 'research.schema.json',
  tip: 'tip.schema.json',
  'build-example': 'build-example.schema.json',
  person: 'person.schema.json',
  digest: 'digest.schema.json',
  guide: 'guide.schema.json',
  architecture: 'architecture.schema.json',
  observability: 'observability.schema.json',
  community: 'community.schema.json',
  benchmark: 'benchmark.schema.json',
  trend: 'trend.schema.json'
};

// Research-vertical reorganisation: COMPLETE (see x-migration-note in
// schemas/research.schema.json). Every 'paper' entry now lives under
// content/research/{phase}/ and validates against research.schema.json --
// the legacy schemas/paper.schema.json has been retired and removed. This
// function is now a straight passthrough but is kept (rather than removing
// the indirection entirely) since it mirrors validate-structure.js's
// still-active PROJECT_HEADINGS_NEW dispatch-by-`phase`-presence pattern,
// and documents the migration history for future maintainers.
function resolveSchemaKey(entryType) {
  return entryType;
}


const today = new Date().toISOString().slice(0, 10);
const changedOnly = process.argv.includes('--changed-only');
const parseConcurrency = Number(process.env.AI_ARSENAL_PARSE_CONCURRENCY ?? 64);

function formatAjvError(error) {
  const loc = error.instancePath || '(root)';
  return `${loc} ${error.message}${error.params?.additionalProperty ? `: ${error.params.additionalProperty}` : ''}`;
}

function validDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function crossFieldChecks(file, type, data, errors, warnings) {
  for (const field of ['added_date', 'last_reviewed', 'last_commit', 'published_date', 'last_checked']) {
    if (data[field] && !validDateString(data[field])) errors.push(`${file}: ${field} must be a real ISO date (YYYY-MM-DD)`);
    if (data[field] && data[field] > today && field !== 'published_date') warnings.push(`${file}: ${field} is in the future relative to ${today}`);
  }

  if (typeof data.description === 'string') {
    if (data.description.trim().endsWith('.')) warnings.push(`${file}: description should be a sentence fragment without a trailing period for card/list rendering`);
    if (/\s{2,}/.test(data.description)) warnings.push(`${file}: description contains repeated whitespace`);
  }

  if (type === 'tool') {
    if (data.open_source === true && !data.source_url && !data.github_url) warnings.push(`${file}: open_source=true should include source_url or github_url`);
    if (data.free_tier === true && !data.free_tier_limits) warnings.push(`${file}: free_tier=true should describe free_tier_limits when known`);
    // Self-hostable describes deployment location, not source licensing. Many
    // proprietary enterprise products support VPC/on-prem deployment, so do
    // not infer open_source=true from self_hostable=true.
  }

  if (type === 'project') {
    if (!String(data.github_url ?? '').startsWith('https://github.com/') && !(data.artifact_type === 'model' && data.hf_url || ['service', 'platform'].includes(data.artifact_type))) warnings.push(`${file}: project github_url should be a GitHub repository URL`);
    if ((data.github_stars ?? 0) === 0 && data.status === 'active' && !(data.artifact_type === 'model' && data.hf_url) && !(data.artifact_type === 'service' && !String(data.github_url ?? '').startsWith('https://github.com/'))) warnings.push(`${file}: github_stars is 0; run update-star-counts.js before public launch`);
    if (data.last_reviewed && data.added_date && data.last_reviewed < data.added_date) errors.push(`${file}: last_reviewed cannot be earlier than added_date`);
    if (data.health_signals?.includes('production-proven')) {
      const hasEvidence = Array.isArray(data.buzz_sources) && data.buzz_sources.length > 0;
      if (!hasEvidence) warnings.push(`${file}: health_signals includes "production-proven" but no buzz_sources evidence is recorded`);
    }
  }

  if (type === 'community') {
    // Community-vertical reorganisation: honesty/currency checks beyond
    // what the schema's structural required-fields can express.
    const activityLower = String(data.activity_evidence ?? '').toLowerCase();
    const claimsNoSignal = activityLower.includes('no public activity signal found') || activityLower.includes('no recent public activity signal');
    if (data.activity_level && data.activity_level !== 'unknown' && claimsNoSignal) {
      errors.push(`${file}: activity_level is "${data.activity_level}" but activity_evidence reads as "no signal found" -- these are contradictory; use activity_level: unknown when no credible signal exists`);
    }
    if (data.activity_level === 'unknown' && !claimsNoSignal && data.activity_evidence && data.activity_evidence.length > 0) {
      warnings.push(`${file}: activity_level is "unknown" but activity_evidence does not read like a "no signal found" statement -- verify this is intentional`);
    }
    if (data.last_checked && data.last_reviewed && data.last_checked < data.last_reviewed) {
      warnings.push(`${file}: last_checked (${data.last_checked}) predates last_reviewed (${data.last_reviewed}) -- activity evidence should be re-verified at least as recently as the entry was last reviewed`);
    }
  }

  if (type === 'paper') {
    if (data.arxiv_id && data.arxiv_url && !data.arxiv_url.includes(data.arxiv_id)) warnings.push(`${file}: arxiv_url does not include arxiv_id ${data.arxiv_id}`);
    if (data.has_code === true && !data.code_url) warnings.push(`${file}: has_code=true should include code_url`);

    // Research-vertical reorganisation: additional integrity checks that only
    // apply once an entry has been migrated (carries `phase`). Mirrors the
    // "Research-specific integrity checklist" in the research-vertical
    // authoring prompt (Phase 4 / Validator persona).
    if (data.phase) {
      if (data.result_status === 'superseded' && !data.superseded_by) {
        errors.push(`${file}: result_status is "superseded" but superseded_by is not set`);
      }

      if (data.practical_applicability === 'high' && (!data.key_contribution || data.key_contribution.length < 10)) {
        warnings.push(`${file}: practical_applicability is "high" but key_contribution is missing or too short to justify it`);
      }
      // `has_code` records whether official code is available. A paper can
      // have no official code and still be independently reproduced by a
      // third party, so only the code-available status is contradictory.
      if (data.has_code === false && data.reproduction_status === 'code-available') {
        warnings.push(`${file}: has_code is false but reproduction_status is "code-available"; verify whether official or third-party code is meant`);
      }
      if (data.has_code === true && !data.code_url) warnings.push(`${file}: has_code=true should include code_url`);
    }
  }
}

// S-26 fix: compile schemas once with a per-type promise to avoid races.
const ajv = new Ajv({ allErrors: true, strict: false });
const validatorPromises = new Map();
async function getValidator(type) {
  if (validatorPromises.has(type)) return validatorPromises.get(type);
  const schemaFile = schemaByType[type];
  if (!schemaFile) return null;
  const promise = (async () => {
    const schema = JSON.parse(await fs.readFile(path.join('schemas', schemaFile), 'utf8'));
    return ajv.compile(schema);
  })();
  validatorPromises.set(type, promise);
  return promise;
}

const candidateFiles = changedOnly ? getChangedMarkdownFiles().filter(isContentEntryCandidate) : null;
const files = await getEntryFiles(candidateFiles);
const errors = [];
const warnings = [];
let checked = 0;
let cursor = 0;

async function validateFile(file) {
  const parsed = await readMarkdown(file);
  if (parsed.parseError) {
    errors.push(`${file}: frontmatter parse error: ${parsed.parseError}`);
    return;
  }
  if (!parsed.hasFrontmatter) {
    errors.push(`${file}: missing YAML frontmatter. Content entries must start with ---`);
    return;
  }
  const entryType = inferEntryType(file, parsed.data);
  const schemaKey = entryType ? resolveSchemaKey(entryType) : null;
  const validate = schemaKey ? await getValidator(schemaKey) : null;
  if (!validate) {
    errors.push(`${file}: unable to infer entry type from path. Move file under a schema-governed content section.`);
    return;
  }

  const expectedId = expectedIdFromFilename(file, entryType);
  if (parsed.data.id && parsed.data.id !== expectedId) {
    errors.push(`${file}: id "${parsed.data.id}" must match filename-derived id "${expectedId}"`);
  }

  if (!validate(parsed.data)) {
    for (const error of validate.errors ?? []) errors.push(`${file}: ${formatAjvError(error)}`);
  }
  crossFieldChecks(file, entryType, parsed.data, errors, warnings);
  checked += 1;
}

async function worker() {
  while (cursor < files.length) {
    const file = files[cursor++];
    try {
      await validateFile(file);
    } catch (error) {
      // A validator bug on one file must degrade to a per-file report, not
      // take down the whole run with a stack trace.
      errors.push(`${file}: validator crashed: ${error.message}`);
    }
  }
}
await Promise.all(Array.from({ length: Math.min(parseConcurrency, Math.max(1, files.length)) }, worker));

if (warnings.length) {
  console.warn(chalk.yellow(`Schema validation warnings (${warnings.length}):`));
  for (const warning of warnings) console.warn(chalk.yellow(`- ${warning}`));
}

if (errors.length) {
  console.error(chalk.red(`Schema validation failed with ${errors.length} error(s):`));
  for (const error of errors) console.error(chalk.red(`- ${error}`));
  process.exit(1);
}

console.log(chalk.green(`Schema validation passed. Checked ${checked} content entr${checked === 1 ? 'y' : 'ies'}.`));
