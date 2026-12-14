import React from 'react';
import {
  ExternalLink,
  Star,
  Layers,
  Maximize2,
  ArrowUpRight,
  BookOpen,
  Check,
  X
} from 'lucide-react';
import { EntryItem } from '../types';
import { freshness } from '../lib/freshness';
import { entryPath } from '../router';

interface SplitPreviewPaneProps {
  item: EntryItem | null;
  onOpenFullModal: (item: EntryItem) => void;
}

export const SplitPreviewPane: React.FC<SplitPreviewPaneProps> = ({
  item,
  onOpenFullModal,
}) => {
  if (!item) {
    return (
      <div className="sticky top-20 h-[calc(100vh-6rem)] rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center p-6 text-center text-neutral-400">
        <Layers className="size-8 text-neutral-300 dark:text-neutral-700 mb-2 animate-bounce" />
        <p className="text-[14px] font-medium text-neutral-600 dark:text-neutral-400">Scroll to preview tools</p>
        <p className="text-[13px] text-neutral-400 mt-1 max-w-[220px]">
          As you scroll through the list, previews appear automatically here.
        </p>
      </div>
    );
  }

  const name = item.name || item.title || item.id || 'AI Tool';
  const desc = item.description || item.summary || item.decision_summary || item.problem || '';
  const stars = item.github_stars;
  const category = item.category || item.artifact_type || 'AI Tool';
  const initial = name.slice(0, 2).toUpperCase();

  const getDomain = () => {
    try {
      if (item.docs_url && (item.docs_url.startsWith('http://') || item.docs_url.startsWith('https://'))) {
        return new URL(item.docs_url).hostname.replace('www.', '');
      }
      if (item.github_url && (item.github_url.startsWith('http://') || item.github_url.startsWith('https://'))) {
        return new URL(item.github_url).hostname.replace('www.', '');
      }
    } catch {}
    return 'knarayanareddy.github.io';
  };
  const domain = getDomain();
  const fresh = freshness(item.last_reviewed);
  const bestWhen = item.best_when ?? item.best_for;
  const avoidWhen = item.avoid_when ?? item.avoid_if;
  const entryHref = entryPath(item.entry_type, item.id);

  const licenseLabel = item.license || (item.open_source ? 'Open source' : null);

  return (
    <div className="h-[calc(100vh-5.5rem)] glass-card rounded-2xl flex flex-col overflow-hidden relative">
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute -top-16 -right-16 size-48 bg-sky-500/10 dark:bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header of Preview Pane */}
      <div className="h-12 px-4 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/40 dark:bg-white/[0.03] backdrop-blur-md flex items-center justify-between shrink-0 relative z-10">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-300 font-semibold">
            Entry Preview
          </span>
        </div>

        <button
          onClick={() => onOpenFullModal(item)}
          title="Expand to full preview (⌘ E)"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] font-mono text-neutral-600 dark:text-neutral-300 hover:text-sky-800 dark:hover:text-sky-400 glass-pill transition-all"
        >
          <Maximize2 className="size-3" />
          <span>Full ⌘ E</span>
        </button>
      </div>

      {/* Pane Content with Smooth Cross-Fade on Item Change */}
      <div key={item.id} className="flex-1 overflow-y-auto p-4 space-y-4 animate-in fade-in slide-in-from-bottom-1 duration-150 relative z-10">
        {/* Title Bar */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center font-mono font-bold text-[13px] shrink-0 shadow-2xs">
              {initial}
            </div>
            <div>
              <h3 className="font-bold text-[16px] text-neutral-900 dark:text-neutral-100 leading-tight">
                {name}
              </h3>
              <p className="text-[13px] font-mono text-neutral-400 dark:text-neutral-500 mt-0.5">
                {domain}{fresh.label ? ` • ${fresh.label}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {item.enrichment_status && (
              <span
                className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${
                  item.enrichment_status === 'verified'
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900'
                    : item.enrichment_status === 'reviewed'
                      ? 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-900'
                      : 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900'
                }`}
                title={`Content status: ${item.enrichment_status}`}
              >
                {item.enrichment_status}
              </span>
            )}
            {stars && stars > 0 ? (
              <span className="flex items-center gap-1 text-[13px] font-mono text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">
                <Star className="size-3 text-amber-500 fill-amber-500" />
                {stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars}
              </span>
            ) : null}
          </div>
        </div>

        {/* Description */}
        <p className="text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {desc}
        </p>

        {/* Editorial verdict — real catalogue fields (the old pane showed a
            simulated terminal with invented CUDA/latency numbers here). */}
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 p-3.5 space-y-2.5">
          {item.verdict ? (
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Verdict
              </span>
              <span className="text-[13px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                {item.verdict.replace(/-/g, ' ')}
              </span>
            </div>
          ) : (
            <span className="text-[13px] text-neutral-500 dark:text-neutral-400">
              No editorial verdict recorded yet.
            </span>
          )}
          {item.verdict_rationale && (
            <p className="text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {item.verdict_rationale}
            </p>
          )}
          {bestWhen && bestWhen[0] && (
            <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed flex items-start gap-1.5">
              <Check className="size-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span><strong className="font-semibold">Best when:</strong> {bestWhen[0]}</span>
            </p>
          )}
          {avoidWhen && avoidWhen[0] && (
            <p className="text-[13px] text-neutral-700 dark:text-neutral-300 leading-relaxed flex items-start gap-1.5">
              <X className="size-3.5 text-rose-600 mt-0.5 shrink-0" />
              <span><strong className="font-semibold">Avoid when:</strong> {avoidWhen[0]}</span>
            </p>
          )}
        </div>

        {/* Quick Specs Grid */}
        <div className="grid grid-cols-2 gap-2 text-[13px]">
          <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800">
            <span className="text-neutral-400 uppercase font-mono text-[13px]">Category</span>
            <p className="font-semibold text-neutral-800 dark:text-neutral-200 truncate mt-0.5">{category}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800">
            <span className="text-neutral-400 uppercase font-mono text-[13px]">License</span>
            <p className="font-semibold text-neutral-800 dark:text-neutral-200 truncate mt-0.5">
              {licenseLabel || '—'}
            </p>
          </div>
        </div>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 4).map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[13px] font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Footer Actions */}
      <div className="h-12 px-4 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 flex items-center justify-between shrink-0">
        {entryHref ? (
          <a
            href={entryHref}
            className="text-[13px] font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 flex items-center gap-1 transition-colors"
          >
            <BookOpen className="size-3" />
            <span>Full entry</span>
          </a>
        ) : (
          <span />
        )}

        {(item.docs_url || item.github_url) && (
          <a
            href={item.docs_url || item.github_url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="h-7 px-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[13px] font-medium flex items-center gap-1 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors shadow-2xs"
          >
            <span>Visit site</span>
            <ArrowUpRight className="size-3" />
          </a>
        )}
      </div>
    </div>
  );
};
