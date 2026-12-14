import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup, screen } from '@testing-library/react';
import { PreviewModal } from './PreviewModal';
import { SplitPreviewPane } from './SplitPreviewPane';
import { HoverPreviewCard } from './HoverPreviewCard';
import { Header } from './Header';
import { EntryItem } from '../types';

/**
 * Trust regression tests (end-to-end review P0): the preview surfaces used
 * to render a simulated terminal with invented benchmark numbers
 * ("CUDA 12.4 • H100 SXM5", "1,840 tokens/sec"), name-derived code
 * snippets, a fake "LIVE RUNTIME" badge, and fabricated best/avoid
 * fallbacks — while the real verdict fields sat unused in the data.
 * These tests pin the replacement: real fields only, honest empty states.
 */

const tool: EntryItem = {
  id: 'vllm',
  entry_type: 'tool',
  name: 'vLLM',
  description: 'High-throughput inference engine for LLMs.',
  github_url: 'https://github.com/vllm-project/vllm',
  docs_url: 'https://docs.vllm.ai',
  github_stars: 42000,
  verdict: 'best-in-class',
  verdict_rationale: 'Reference implementation for high-throughput serving.',
  best_when: ['You need OpenAI-compatible high-throughput serving.'],
  avoid_when: ['You need a managed endpoint with an SLA.'],
  pricing_detail: 'Open source — self-hosted.',
  reviewed_by: 'ai-assisted',
  last_reviewed: '2026-11-01',
  enrichment_status: 'reviewed',
  maturity: 'production',
  primary_language: 'Python',
  tags: ['inference'],
};

const bare: EntryItem = {
  id: 'mystery-tool',
  entry_type: 'tool',
  name: 'Mystery Tool',
  description: 'An entry with no editorial fields recorded yet.',
};

afterEach(() => cleanup());

describe('PreviewModal — real fields only', () => {
  it('shows the recorded verdict, fit, pricing and review — not simulations', () => {
    render(
      <PreviewModal item={tool} allItems={[tool]} onClose={() => {}} onSelectItem={() => {}} />
    );
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText('best in class')).toBeTruthy();
    expect(
      screen.getByText('Reference implementation for high-throughput serving.')
    ).toBeTruthy();
    expect(screen.getByText('You need OpenAI-compatible high-throughput serving.')).toBeTruthy();
    expect(screen.getByText('You need a managed endpoint with an SLA.')).toBeTruthy();
    expect(screen.getByText('Open source — self-hosted.')).toBeTruthy();
    expect(screen.getByText('the AI-assisted editorial pipeline')).toBeTruthy();
    // real code of conduct for fabricated surfaces
    expect(document.body.textContent).not.toMatch(/H100|tokens\/sec|not a live session/);
    expect(document.body.textContent).not.toMatch(/localhost:8000|Illustrative simulations/);
    expect(document.body.textContent).not.toMatch(/SamplingParams|1,840/);
  });

  it('uses honest empty states when no editorial fields exist', () => {
    render(
      <PreviewModal item={bare} allItems={[bare]} onClose={() => {}} onSelectItem={() => {}} />
    );
    expect(screen.getByText(/No editorial verdict recorded/)).toBeTruthy();
    expect(screen.getAllByText('Not recorded for this entry type yet.').length).toBe(2);
    // the old component invented these fallbacks
    expect(document.body.textContent).not.toMatch(/High-concurrency deployments/);
    expect(document.body.textContent).not.toMatch(/Production Ready|★ 12,000/);
  });
});

describe('SplitPreviewPane — real fields only', () => {
  it('renders verdict and freshness instead of a fake terminal', () => {
    render(<SplitPreviewPane item={tool} onOpenFullModal={() => {}} />);
    expect(screen.getByText('best in class')).toBeTruthy();
    expect(
      screen.getByText(/Best when:/)
    ).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/CUDA|22ms|pip install/);
    expect(document.body.textContent).not.toMatch(/not a live session/);
  });

  it('shows an honest line when nothing is recorded', () => {
    render(<SplitPreviewPane item={bare} onOpenFullModal={() => {}} />);
    expect(screen.getByText('No editorial verdict recorded yet.')).toBeTruthy();
    expect(screen.getByText('—')).toBeTruthy(); // license: no invention
  });
});

describe('HoverPreviewCard — no fake runtime', () => {
  it('never claims a live runtime or fabricates install commands', () => {
    render(<HoverPreviewCard item={tool} position={{ x: 10, y: 10 }} visible />);
    expect(document.body.textContent).not.toMatch(/LIVE RUNTIME/);
    expect(document.body.textContent).not.toMatch(/pip install|import vllm/);
    expect(screen.getByText(/verdict: best in class/)).toBeTruthy();
  });
});

describe('Header — no fake Log in', () => {
  it('has no Log in control', () => {
    render(
      <Header
        dataAsOf="2026-12-13"
        onOpenCommandPalette={() => {}}
        onOpenExplorePreview={() => {}}
        onOpenSubmitModal={() => {}}
        onToggleMobileMenu={() => {}}
        viewMode="list"
        onToggleViewMode={() => {}}
        isDark={false}
        onToggleTheme={() => {}}
      />
    );
    expect(document.body.textContent).not.toMatch(/Log in/);
  });
});
