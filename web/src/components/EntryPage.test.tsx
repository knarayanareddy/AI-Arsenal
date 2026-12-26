import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { EntryPage } from './EntryPage';

const fullEntry = {
  id: 'paperclip',
  entry_type: 'project',
  name: 'Paperclip',
  description: 'Agent control plane.',
  body_html:
    '<h2>Getting Started</h2><p>Run the quickstart.</p>' +
    '<h2>Key Use Cases</h2><p>Manage a team of agents.</p>' +
    '<h2>Strengths</h2><p>Durable task state.</p>',
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.pushState({}, '', '/');
});

describe('EntryPage — full entry route', () => {
  it('renders the full article body from the collection data', async () => {
    window.history.pushState({}, '', '/projects/paperclip/');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ items: [fullEntry] }),
      })
    );

    render(<EntryPage collection="projects" id="paperclip" />);

    expect(await screen.findByRole('heading', { name: 'Paperclip' })).toBeTruthy();
    expect(screen.getByText('Getting Started')).toBeTruthy();
    expect(screen.getByText('Key Use Cases')).toBeTruthy();
    expect(screen.getByText('Strengths')).toBeTruthy();
    expect(screen.getByText('Run the quickstart.')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Back to projects/ }).getAttribute('href')).toBe(
      '/projects/'
    );
    expect(document.body.textContent).not.toMatch(/Read the full entry/);
  });

  it('shows an honest not-found state for an unknown entry', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ items: [] }),
      })
    );

    render(<EntryPage collection="projects" id="missing-entry" />);

    expect(await screen.findByText('Entry not found')).toBeTruthy();
    expect(screen.getByText(/missing-entry/)).toBeTruthy();
  });
});
