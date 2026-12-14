import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, ArrowUpRight } from 'lucide-react';
import { EntryItem } from '../types';
import { freshness, TONE_TEXT, TONE_DOT } from '../lib/freshness';
import { pairFile, hasComparePage } from '../lib/compare';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { getBase, entryPath } from '../router';

interface CompareModalProps {
  items: EntryItem[];
  onClose: () => void;
}

const VERDICT_TONE: Record<string, string> = {
  'best-in-class': 'text-emerald-700 dark:text-emerald-400',
  recommended: 'text-emerald-700 dark:text-emerald-400',
  'solid-choice': 'text-sky-700 dark:text-sky-400',
  watching: 'text-neutral-600 dark:text-neutral-400',
  'use-with-caution': 'text-amber-700 dark:text-amber-400',
  deprecated: 'text-rose-700 dark:text-rose-400',
};

const str = (v: unknown): string | null =>
  v === undefined || v === null || v === '' ? null : String(v);

/** One attribute row across every compared entry. */
interface AttrRow {
  label: string;
  render: (item: EntryItem) => React.ReactNode;
}

const text = (get: (i: EntryItem) => unknown) => (i: EntryItem): React.ReactNode => {
  const v = str(get(i));
  return v ?? <span className="text-ink-3">—</span>;
};

const ATTRS: AttrRow[] = [
  {
    label: 'Verdict',
    render: (i) => {
      const v = str(i.verdict);
      if (!v) return <span className="text-ink-3">—</span>;
      return (
        <span className={`font-semibold ${VERDICT_TONE[v] ?? 'text-ink-2'}`}>{v}</span>
      );
    },
  },
  { label: 'Verdict rationale', render: text((i) => i.verdict_rationale) },
  { label: 'Best when', render: text((i) => i.best_when ?? i.best_for) },
  { label: 'Avoid when', render: text((i) => i.avoid_when ?? i.avoid_if) },
  {
    label: 'Stars',
    render: (i) =>
      typeof i.github_stars === 'number' && i.github_stars > 0 ? (
        `★ ${i.github_stars.toLocaleString('en-US')}`
      ) : (
        <span className="text-ink-3">—</span>
      ),
  },
  { label: 'License', render: text((i) => i.license) },
  { label: 'Maturity', render: text((i) => i.maturity) },
  { label: 'Cost', render: text((i) => i.pricing_detail ?? i.cost_model) },
  { label: 'Phase', render: text((i) => i.phase) },
  { label: 'Category', render: text((i) => i.category ?? i.subcategory ?? i.job) },
  {
    label: 'Last reviewed',
    render: (i) => {
      if (!i.last_reviewed) return <span className="text-ink-3">—</span>;
      const f = freshness(i.last_reviewed);
      return (
        <span className="inline-flex items-center gap-1.5 font-mono">
          <span className={`inline-block size-1.5 rounded-full ${TONE_DOT[f.tone ?? 'aging']}`} />
          <span className={TONE_TEXT[f.tone ?? 'aging']}>
            {i.last_reviewed} · {f.label}
          </span>
        </span>
      );
    },
  },
  {
    label: 'Tags',
    render: (i) =>
      Array.isArray(i.tags) && i.tags.length ? (
        <span className="flex flex-wrap gap-1">
          {i.tags.slice(0, 6).map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-field border border-line-soft"
            >
              {t}
            </span>
          ))}
        </span>
      ) : (
        <span className="text-ink-3">—</span>
      ),
  },
];

export const CompareModal: React.FC<CompareModalProps> = ({ items, onClose }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  useFocusTrap(rootRef, true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (items.length < 2) return null;
  const [first, second] = items;
  const shareable = items.length === 2 && hasComparePage(first, second);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Compare ${items.length} entries`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-surface border border-line rounded-card shadow-2xl animate-modal flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 p-4 border-b border-line">
          <div>
            <h2 className="text-h4 font-bold text-ink">Compare</h2>
            <p className="text-caption text-ink-2 mt-0.5">
              {items.length} entries side by side · verdict-first
            </p>
          </div>
          <div className="flex items-center gap-2">
            {shareable && (
              <a
                href={`${getBase()}compare/${pairFile(first.id, second.id)}/`}
                className="inline-flex items-center gap-1.5 text-caption font-medium text-accent-solid hover:underline tap px-2.5 py-1.5 rounded-control border border-line bg-field"
              >
                Shareable page <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="p-2 rounded-control text-ink-3 hover:text-ink hover:bg-field tap"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-4">
          <div
            className="grid gap-x-4 gap-y-3 min-w-fit"
            style={{ gridTemplateColumns: `9rem repeat(${items.length}, minmax(14rem, 1fr))` }}
          >
            {/* Header row */}
            <div />
            {items.map((i) => (
              <div key={i.id} className="pb-1">
                <a
                  href={entryPath(i.entry_type || first.entry_type, i.id) ?? undefined}
                  className="text-body font-bold text-ink hover:text-accent-solid hover:underline"
                >
                  {i.name || i.title || i.id}
                </a>
                <div className="text-micro font-mono text-ink-3 mt-0.5">
                  {i.entry_type ?? first.entry_type}
                </div>
              </div>
            ))}

            {ATTRS.map((attr) => (
              <React.Fragment key={attr.label}>
                <div className="text-micro font-mono uppercase tracking-wide text-ink-3 pt-1">
                  {attr.label}
                </div>
                {items.map((i) => (
                  <div
                    key={i.id}
                    className="text-caption text-ink-2 leading-relaxed break-words"
                  >
                    {attr.render(i)}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-3 border-t border-line bg-field/60 px-4">
          <span className="text-micro font-mono text-ink-3">
            {shareable
              ? 'This pair has a shareable SSG compare page.'
              : 'No SSG compare page for this combination — share the app URL.'}
          </span>
          <a
            href={entryPath(first.entry_type, first.id) ?? undefined}
            className="inline-flex items-center gap-1.5 text-caption font-medium text-ink-2 hover:text-ink tap"
          >
            Open first entry <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
