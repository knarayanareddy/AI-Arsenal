import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { MockInstance } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SubmitModal, slugify, buildDraftContent, buildPrUrl } from './SubmitModal';

const valid = {
  name: 'SGLang',
  url: 'https://github.com/sgl-project/sglang',
  github: 'contributor-1',
  description: 'Fast serving framework for large language models with RadixAttention.',
};

function fill(overrides: Partial<typeof valid> = {}) {
  const f = { ...valid, ...overrides };
  fireEvent.change(screen.getByLabelText('Resource Name'), { target: { value: f.name } });
  fireEvent.change(screen.getByLabelText('GitHub or Official URL'), { target: { value: f.url } });
  fireEvent.change(screen.getByLabelText('Your GitHub Username'), { target: { value: f.github } });
  fireEvent.change(screen.getByLabelText('One-Line Description'), { target: { value: f.description } });
}

describe('SubmitModal', () => {
  let open: MockInstance<typeof window.open>;
  beforeEach(() => {
    open = vi.spyOn(window, 'open').mockImplementation(() => null);
  });
  afterEach(() => open.mockRestore());

  it('gates both actions until the submission validates', () => {
    render(<SubmitModal isOpen onClose={() => {}} />);
    expect((screen.getByRole('button', { name: /Open PR draft/ }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: /Open issue/ }) as HTMLButtonElement).disabled).toBe(true);
    fill({ url: 'not-a-url' });
    fireEvent.change(screen.getByLabelText('Resource Name'), { target: { value: 'SGLang' } });
    // url error surfaced, buttons still disabled
    expect(screen.getAllByRole('alert').length).toBeGreaterThan(0);
    expect((screen.getByRole('button', { name: /Open PR draft/ }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('opens GitHub new-file editor with a prefilled draft at the phase path', () => {
    render(<SubmitModal isOpen onClose={() => {}} />);
    fill();
    fireEvent.click(screen.getByText('Open PR draft'));
    expect(open).toHaveBeenCalledTimes(1);
    const target = String(open.mock.calls[0][0]);
    expect(target).toContain('https://github.com/knarayanareddy/AI-Arsenal/new/main?');
    expect(target).toContain('filename=content%2Ftools%2Fserving-and-deployment%2Fsglang.md');
    const valueParam = new URL(String(target)).searchParams.get('value') ?? '';
    expect(valueParam).toContain('id: "sglang"');
    expect(valueParam).toContain('added_by: "contributor-1"');
    expect(valueParam).toContain('phase: "serving-and-deployment"');
    expect(screen.getByText('Draft PR file opened')).toBeTruthy();
  });

  it('keeps the issue flow working with the add-project template', () => {
    render(<SubmitModal isOpen onClose={() => {}} />);
    fill();
    fireEvent.click(screen.getByText('Open issue'));
    expect(open).toHaveBeenCalledTimes(1);
    const target = String(open.mock.calls[0][0]);
    expect(target).toContain('github.com/knarayanareddy/AI-Arsenal/issues/new?');
    expect(target).toContain('template=add-project.yml');
    expect(screen.getByText('GitHub issue form opened')).toBeTruthy();
  });
});

describe('draft generation', () => {
  it('slugify matches scripts/scaffold.js', async () => {
    // @ts-expect-error — plain-JS script without type declarations
    const { slugify: scaffoldSlug } = await import('../../../scripts/scaffold.js');
    for (const s of ['SGLang', '  DeepSeek R1! ', 'DSPy', 'Qwen2.5-VL']) {
      expect(slugify(s)).toBe(scaffoldSlug(s));
    }
  });

  it('buildDraftContent fills the real templates/tool-entry.md without touching editorial placeholders', () => {
    const templatePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../templates/tool-entry.md');
    const template = fs.readFileSync(templatePath, 'utf8');
    expect(template.length).toBeGreaterThan(500);
    const out = buildDraftContent({ ...valid, category: 'RAG & Vector Retrieval' }, '2026-12-13');
    // Same skeleton as the repo template (body sections preserved).
    for (const section of ['## Overview', '## Key Features', '## Limitations / When NOT to Use', '## Buzz & Reception']) {
      expect(out).toContain(section);
    }
    // Substitutions applied.
    expect(out).toContain('id: "sglang"');
    expect(out).toContain('name: "SGLang"');
    expect(out).toContain('url: "https://github.com/sgl-project/sglang"');
    expect(out).toContain('added_by: "contributor-1"');
    expect(out).toContain('added_date: "2026-12-13"');
    expect(out).toContain('phase: "data-ingestion"');
    expect(out).toContain('  - vector-search');
    expect(out).toContain('*Last reviewed: 2026-12-13 by @contributor-1*');
    // Editorial conclusions are never invented — template text stays.
    expect(out).toContain('verdict: "recommended"');
    expect(out).toContain('Specific condition when this tool is the right choice');
    // No template identity leftovers in frontmatter.
    const frontmatter = out.slice(0, out.indexOf('\n---', 4) + 4);
    expect(frontmatter).not.toContain('example-tool');
    expect(frontmatter).not.toContain('Example Tool');
    expect(frontmatter).not.toContain('github-username');
    expect(frontmatter).not.toContain('2026-06-13');
    // Roughly the same document as the raw template (only line substitutions).
    expect(out.split('\n').length).toBe(template.split('\n').length);
  });

  it('buildPrUrl encodes filename and value', () => {
    const u = buildPrUrl('content/tools/model-layer/x.md', 'id: "x"');
    expect(u).toContain('filename=content%2Ftools%2Fmodel-layer%2Fx.md');
    expect(new URL(u).searchParams.get('value')).toBe('id: "x"');
  });
});
