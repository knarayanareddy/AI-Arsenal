#!/usr/bin/env node
/**
 * Run each validation gate independently and report ALL results.
 *
 * The old `validate:all` chained gates with `&&`, so the first failure
 * masked every later gate and a single defect looked like one error instead
 * of the full picture (review finding: "Make each gate independent so one
 * failure never masks others").
 *
 * Usage: node scripts/run-validators.js validate validate:taxonomy ...
 */
import { spawnSync } from 'node:child_process';

const gates = process.argv.slice(2);
if (gates.length === 0) {
  console.error('usage: node scripts/run-validators.js <pnpm-script> [...more]');
  process.exit(2);
}

const results = [];
for (const gate of gates) {
  console.log(`\n══════ ${gate} ══════`);
  const r = spawnSync('pnpm', ['run', gate], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  results.push({ gate, code: r.status ?? 1 });
}

console.log('\n────── gate summary ──────');
let failed = 0;
for (const { gate, code } of results) {
  console.log(`${code === 0 ? 'PASS' : 'FAIL'}  ${gate}`);
  if (code !== 0) failed++;
}
if (failed > 0) {
  console.error(`\n${failed} of ${results.length} gate(s) failed.`);
  process.exit(1);
}
console.log(`\nall ${results.length} gates passed.`);
