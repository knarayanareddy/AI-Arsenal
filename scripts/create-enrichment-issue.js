#!/usr/bin/env node
// File (or refresh) the single tracking issue for the enrichment review
// queue — the issue-side counterpart to scripts/enrichment-report.js.
//
// Reads data/enrichment-report.json and upserts ONE issue titled
// "Enrichment review queue" so repeated monthly runs refresh the body
// instead of spamming new issues. Without GITHUB_TOKEN/GITHUB_REPOSITORY it
// reports what it would do and exits 0, so local runs and CI dry-runs are
// safe (same contract as scripts/create-stale-issues.js).
import fs from 'node:fs/promises';
import path from 'node:path';
import chalk from 'chalk';

export const ISSUE_TITLE = 'Enrichment review queue';

export function buildIssueBody(report) {
  const lines = [
    `Automated from \`${'scripts/enrichment-report.js'}\` — generated ${report.generated_at}.`,
    '',
    `**Queue:** ${report.queue} of ${report.total_entries} entries need review work; ${report.done} are reviewed/verified and fresh.`,
    '',
    '| Priority | Count | Meaning |',
    '|---|---:|---|',
    `| p0 | ${report.by_priority.p0} | missing or invalid \`enrichment_status\` |`,
    `| p1 | ${report.by_priority.p1} | \`draft\` and last reviewed > ${report.threshold_days}d ago |`,
    `| p2 | ${report.by_priority.p2} | \`reviewed\`/\`verified\` but stale → re-review |`,
    `| p3 | ${report.by_priority.p3} | \`draft\`, fresh — awaiting first review |`,
    '',
    `First ${Math.min(25, report.entries.length)} by priority:`,
    '',
    '| # | Priority | Entry | Status | Last reviewed | Age (days) |',
    '|---:|---|---|---|---|---:|',
  ];
  report.entries.slice(0, 25).forEach((row, i) => {
    lines.push(
      `| ${i + 1} | ${row.priority} | \`${row.id}\` (${row.type}) | ${row.enrichment_status} | ${row.last_reviewed ?? '—'} | ${row.age_days ?? '—'} |`
    );
  });
  lines.push(
    '',
    'Full queue: `data/enrichment-report.json` in the monthly automation PR, or run `pnpm run report:enrichment` locally.',
    '',
    '_This issue is refreshed automatically; it is not a comment thread._'
  );
  return lines.join('\n');
}

export async function upsertIssue({ token, repo, body }) {
  const api = async (method, urlPath, payload) => {
    const res = await fetch(`https://api.github.com${urlPath}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(payload ? { 'Content-Type': 'application/json' } : {}),
      },
      body: payload ? JSON.stringify(payload) : undefined,
    });
    if (!res.ok) throw new Error(`${method} ${urlPath} → ${res.status} ${await res.text()}`);
    return res.json();
  };

  const q = encodeURIComponent(`repo:${repo} in:title "${ISSUE_TITLE}" type:issue state:open`);
  const found = await api('GET', `/search/issues?q=${q}&per_page=5`);
  const existing = (found.items || []).find((it) => it.title === ISSUE_TITLE);
  if (existing) {
    await api('PATCH', `/repos/${repo}/issues/${existing.number}`, { body });
    return { action: 'updated', number: existing.number };
  }
  const created = await api('POST', `/repos/${repo}/issues`, {
    title: ISSUE_TITLE,
    body,
    labels: ['needs-review', 'automation'],
  });
  return { action: 'created', number: created.number };
}

async function main() {
  const limitArg = process.argv.find((arg) => arg.startsWith('--limit='));
  const dryRun = process.argv.includes('--dry-run');

  const report = JSON.parse(await fs.readFile('data/enrichment-report.json', 'utf8'));
  if (!report.queue) {
    console.log(chalk.green('Enrichment queue is empty — nothing to file.'));
    return;
  }
  const body = buildIssueBody(report);

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const repo = process.env.GITHUB_REPOSITORY;
  if (dryRun || !token || !repo) {
    console.log(chalk.yellow('Dry run (no GITHUB_TOKEN/GITHUB_REPOSITORY) — would file:'));
    console.log(`  ${ISSUE_TITLE} — ${report.queue} queued entries`);
    if (process.argv.includes('--print-body')) console.log(body);
    return;
  }

  const result = await upsertIssue({ token, repo, body });
  console.log(
    chalk.green(`Issue #${result.number} ${result.action} (${report.queue} queued entries).`)
  );
  if (limitArg) console.log('(body shows the first 25 rows regardless of --limit)');
}

if (process.argv[1] && import.meta.url === `file://${path.resolve(process.argv[1])}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
