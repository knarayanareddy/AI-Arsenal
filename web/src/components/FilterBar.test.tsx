import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterBar } from './FilterBar';

function makeProps(overrides: Partial<Parameters<typeof FilterBar>[0]> = {}) {
  return {
    searchQuery: '',
    onSearchChange: vi.fn(),
    maturities: ['production', 'beta'],
    selectedMaturity: '',
    onSelectMaturity: vi.fn(),
    languages: ['python'],
    selectedLanguage: '',
    onSelectLanguage: vi.fn(),
    licenses: ['mit'],
    selectedLicense: '',
    onSelectLicense: vi.fn(),
    costs: ['open-source'],
    selectedCost: '',
    onSelectCost: vi.fn(),
    selectedReviewed: '',
    onSelectReviewed: vi.fn(),
    onClearFilters: vi.fn(),
    hasActiveFilters: false,
    resultCount: 3,
    totalCount: 10,
    sortMode: 'recommended' as const,
    onSortChange: vi.fn(),
    ...overrides,
  };
}

describe('FilterBar', () => {
  it('emits search text changes', () => {
    const props = makeProps();
    render(<FilterBar {...props} />);
    fireEvent.change(screen.getByLabelText('Filter entries in this view'), {
      target: { value: 'vllm' },
    });
    expect(props.onSearchChange).toHaveBeenCalledWith('vllm');
  });

  it('shows the inline clear button only while text is present', () => {
    const props = makeProps({ searchQuery: 'vllm' });
    render(<FilterBar {...props} />);
    fireEvent.click(screen.getByLabelText('Clear filter text'));
    expect(props.onSearchChange).toHaveBeenCalledWith('');
  });

  it('routes facet selections from the chip menu to their callbacks', () => {
    const props = makeProps();
    render(<FilterBar {...props} />);
    fireEvent.click(screen.getByRole('button', { name: /^Maturity/ }));
    fireEvent.click(screen.getByRole('option', { name: /Maturity: production/ }));
    expect(props.onSelectMaturity).toHaveBeenCalledWith('production');
  });

  it('closes the chip menu after choosing', () => {
    const props = makeProps();
    render(<FilterBar {...props} />);
    fireEvent.click(screen.getByRole('button', { name: /^Maturity/ }));
    expect(screen.getByRole('option', { name: /Maturity: beta/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('option', { name: /Maturity: beta/ }));
    expect(screen.queryByRole('option', { name: /Maturity: beta/ })).toBeNull();
  });

  it('hides single-option facets (nothing to choose)', () => {
    render(<FilterBar {...makeProps()} />);
    expect(screen.queryByRole('button', { name: /^License/ })).toBeNull();
    expect(screen.queryByRole('button', { name: /^Cost/ })).toBeNull();
  });

  it('shows the result count', () => {
    render(<FilterBar {...makeProps()} />);
    expect(screen.getByText('3 of 10 shown')).toBeTruthy();
  });

  it('exposes a sort control that reports the chosen mode', () => {
    const props = makeProps();
    render(<FilterBar {...props} />);
    // default sort always visible with its current value
    expect(screen.getByText('Sort: Recommended')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Sort: Recommended' }));
    fireEvent.click(screen.getByRole('option', { name: /Name A–Z/ }));
    expect(props.onSortChange).toHaveBeenCalledWith('name');
  });

  it('lists active filters as removable pills', () => {
    const props = makeProps({
      selectedMaturity: 'production',
      selectedReviewed: '30',
      hasActiveFilters: true,
    });
    render(<FilterBar {...props} />);
    // chip + pill share label text — assert inside the Active filters row
    const pills = screen.getByLabelText('Active filters');
    expect(pills.textContent).toContain('Maturity: production');
    expect(pills.textContent).toContain('Verified ≤30d');
    fireEvent.click(screen.getByLabelText('Clear maturity filter'));
    expect(props.onSelectMaturity).toHaveBeenCalledWith('');
  });

  it('offers Reset filters only when a filter is active', () => {
    const inactive = makeProps();
    const { unmount } = render(<FilterBar {...inactive} />);
    expect(screen.queryByText('Reset filters')).toBeNull();
    unmount();

    const active = makeProps({ hasActiveFilters: true });
    render(<FilterBar {...active} />);
    fireEvent.click(screen.getByText('Reset filters'));
    expect(active.onClearFilters).toHaveBeenCalledTimes(1);
  });
});
