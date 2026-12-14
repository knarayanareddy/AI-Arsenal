import { describe, it, expect, afterEach, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { CompareTray } from './CompareTray';
import { EntryItem } from '../types';

afterEach(cleanup);

const item = (id: string, name: string): EntryItem => ({ id, name }) as EntryItem;

const renderTray = (over: Partial<Parameters<typeof CompareTray>[0]> = {}) => {
  const props = {
    items: [item('a', 'Alpha'), item('b', 'Beta')],
    onRemove: () => {},
    onCompare: () => {},
    onClear: () => {},
    ...over,
  };
  return { props, ...render(<CompareTray {...props} />) };
};

describe('CompareTray', () => {
  it('renders nothing with no selection', () => {
    renderTray({ items: [] });
    expect(screen.queryByRole('toolbar', { name: 'Compare tray' })).toBeNull();
  });

  it('shows chips and disables Compare until 2 are picked', () => {
    renderTray({ items: [item('a', 'Alpha')] });
    expect(screen.getByText('Alpha')).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Compare$/ })).toBeTruthy(); // disabled
    expect(
      (screen.getByRole('button', { name: /^Compare$/ }) as HTMLButtonElement).disabled
    ).toBe(true);
  });

  it('enables Compare with the count at 2+', () => {
    renderTray();
    const btn = screen.getByRole('button', { name: 'Compare (2)' }) as HTMLButtonElement;
    expect(btn.disabled).toBe(false);
  });

  it('removes a chip and clears everything', () => {
    const onRemove = vi.fn();
    const onClear = vi.fn();
    renderTray({ onRemove, onClear });
    fireEvent.click(screen.getByRole('button', { name: 'Remove Alpha from comparison' }));
    expect(onRemove).toHaveBeenCalledWith('a');
    fireEvent.click(screen.getByRole('button', { name: 'Clear comparison selection' }));
    expect(onClear).toHaveBeenCalled();
  });

  it('fires onCompare from the primary button', () => {
    const onCompare = vi.fn();
    renderTray({ onCompare });
    fireEvent.click(screen.getByRole('button', { name: 'Compare (2)' }));
    expect(onCompare).toHaveBeenCalledTimes(1);
  });
});
