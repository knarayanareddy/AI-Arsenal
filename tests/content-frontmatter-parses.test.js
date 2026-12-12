import test from 'node:test';
import assert from 'node:assert/strict';
import { getEntryFiles, readMarkdown } from '../scripts/utils/frontmatter.js';

// Every content entry must have parseable frontmatter with a usable id.
//
// This is the regression net for the review P0 where two malformed YAML
// files (unquoted `verdict_rationale: ...: ...`) crashed the validators with
// a raw stack trace instead of a file-by-file report. readMarkdown now
// returns { parseError } instead of throwing; this test asserts the whole
// catalog parses AND that the error surface itself works.
test('every content entry parses with frontmatter and an id', async () => {
  const files = await getEntryFiles();
  assert.ok(files.length > 0, 'expected content entries to scan');

  const failures = [];
  for (const file of files) {
    const parsed = await readMarkdown(file);
    if (parsed.parseError) {
      failures.push(`${file}: parse error: ${parsed.parseError}`);
      continue;
    }
    if (!parsed.hasFrontmatter) {
      failures.push(`${file}: missing YAML frontmatter (must start with ---)`);
      continue;
    }
    if (!parsed.data.id) {
      failures.push(`${file}: frontmatter has no id`);
    }
  }

  assert.deepEqual(
    failures,
    [],
    `frontmatter must parse for all ${files.length} entries:\n${failures.join('\n')}`
  );
});

test('readMarkdown reports malformed YAML as parseError instead of throwing', async () => {
  // Simulate the historical failure mode: an unquoted colon pair in a value.
  const fs = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'arsenal-parse-'));
  const file = path.join(dir, 'broken.md');
  await fs.writeFile(file, '---\nid: broken\nverdict_rationale: reason: because\n---\nbody\n');

  const parsed = await readMarkdown(file);
  assert.ok(parsed.parseError, 'expected a parseError for malformed YAML');
  assert.equal(parsed.hasFrontmatter, true);

  await fs.rm(dir, { recursive: true, force: true });
});
