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

  it('routes facet selections to their callbacks', () => {
    const props = makeProps();
    render(<FilterBar {...props} />);
    fireEvent.change(screen.getByLabelText('Filter by maturity'), {
      target: { value: 'production' },
    });
    expect(props.onSelectMaturity).toHaveBeenCalledWith('production');
  });

  it('hides single-option facets (nothing to choose)', () => {
    render(<FilterBar {...makeProps()} />);
    expect(screen.queryByLabelText('Filter by license')).toBeNull();
    expect(screen.queryByLabelText('Filter by cost model')).toBeNull();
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
