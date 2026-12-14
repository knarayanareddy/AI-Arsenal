import React from 'react';
import { GitCompare, X, Trash2 } from 'lucide-react';
import { EntryItem } from '../types';
import { COMPARE_CAP } from '../lib/compare';

interface CompareTrayProps {
  items: EntryItem[];
  onRemove: (id: string) => void;
  onCompare: () => void;
  onClear: () => void;
}

/** Floating selection tray (review: "pick 2–4 → side-by-side"). */
export const CompareTray: React.FC<CompareTrayProps> = ({
  items,
  onRemove,
  onCompare,
  onClear,
}) => {
  if (items.length === 0) return null;
  const ready = items.length >= 2;

  return (
    <div
      role="toolbar"
      aria-label="Compare tray"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[92vw] bg-surface border border-line rounded-card shadow-2xl px-3 py-2.5 flex flex-wrap items-center gap-2 animate-fade-in"
    >
      <span className="inline-flex items-center gap-1.5 text-micro font-mono uppercase tracking-wide text-ink-3 shrink-0">
        <GitCompare className="size-3.5" />
        {items.length}/{COMPARE_CAP}
      </span>

      {items.map((i) => (
        <span
          key={i.id}
          className="inline-flex items-center gap-1 max-w-[12rem] bg-field border border-line-soft rounded-full pl-2.5 pr-1 py-1"
        >
          <span className="text-caption font-medium text-ink truncate">
            {i.name || i.title || i.id}
          </span>
          <button
            type="button"
            onClick={() => onRemove(i.id)}
            aria-label={`Remove ${i.name || i.title || i.id} from comparison`}
            className="p-1.5 -m-1 rounded-full text-ink-3 hover:text-ink hover:bg-inset tap"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onCompare}
        disabled={!ready}
        title={ready ? 'Open side-by-side comparison' : 'Pick at least 2 entries'}
        className="inline-flex items-center gap-1.5 text-caption font-semibold px-3.5 py-2 rounded-control bg-accent-solid text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 tap shrink-0"
      >
        Compare{ready ? ` (${items.length})` : ''}
      </button>
      <button
        type="button"
        onClick={onClear}
        aria-label="Clear comparison selection"
        className="p-2.5 -m-1 rounded-control text-ink-3 hover:text-ink hover:bg-field tap shrink-0"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
};
