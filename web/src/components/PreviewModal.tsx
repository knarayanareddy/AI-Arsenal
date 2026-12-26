import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ExternalLink,
  Heart,
  ChevronLeft,
  ChevronRight,
  Globe,
  Check,
  BookOpen
} from 'lucide-react';
import { EntryItem } from '../types';
import { getBase, entryPath } from '../router';
import { freshness } from '../lib/freshness';
import { getQualityPill } from './ListView';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface PreviewModalProps {
  item: EntryItem;
  allItems: EntryItem[];
  onClose: () => void;
  onSelectItem: (item: EntryItem) => void;
}

// Bookmarks persist across reloads and are keyed by entry id — the old
// version was component state only, so hearts reset on refresh and leaked
// across item switches (review finding: fake feature).
const BOOKMARKS_KEY = 'ai-arsenal-bookmarks';
const readBookmarks = (): string[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
};

export const PreviewModal: React.FC<PreviewModalProps> = ({
  item,
  allItems,
  onClose,
  onSelectItem,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  useFocusTrap(rootRef, true); // mounted only while an entry is selected
  // Two tabs, both fed by real catalogue fields: the old "Interactive
  // Playground" rendered a simulated terminal with invented benchmark
  // numbers and name-derived code snippets (review P0: fabricated content).
  const [activeTab, setActiveTab] = useState<'verdict' | 'docs'>('verdict');
  const [isBookmarked, setIsBookmarked] = useState(() => readBookmarks().includes(item.id));

  // Re-sync heart when navigating between entries inside the modal.
  useEffect(() => {
    setIsBookmarked(readBookmarks().includes(item.id));
  }, [item.id]);

  const toggleBookmark = () => {
    const next = new Set(readBookmarks());
    if (next.has(item.id)) next.delete(item.id);
    else next.add(item.id);
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify([...next]));
    } catch {
      // storage unavailable (private mode) — keep in-memory state only
    }
    setIsBookmarked(next.has(item.id));
  };

  const name = item.name || item.title || item.id || 'AI Tool';
  const desc = item.description || item.summary || item.decision_summary || item.problem || '';
  const stars = item.github_stars;

  const getDomain = () => {
    try {
      if (item.docs_url && (item.docs_url.startsWith('http://') || item.docs_url.startsWith('https://'))) {
        return new URL(item.docs_url).hostname.replace('www.', '');
      }
      if (item.github_url && (item.github_url.startsWith('http://') || item.github_url.startsWith('https://'))) {
        return new URL(item.github_url).hostname.replace('www.', '');
      }
    } catch {
      // ignore
    }
    return 'knarayanareddy.github.io';
  };
  const domain = getDomain();
  const fresh = freshness(item.last_reviewed);
  const category = item.category || item.artifact_type || 'AI Tool';
  const initial = name.slice(0, 2).toUpperCase();

  // Real editorial fields. Tools record best_when/avoid_when; projects
  // record best_for/avoid_if — read both, never invent a fallback.
  const bestWhen = item.best_when ?? item.best_for;
  const avoidWhen = item.avoid_when ?? item.avoid_if;
  const entryHref = entryPath(item.entry_type, item.id);

  const statusPill = item.enrichment_status ? (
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
  ) : null;

  // Find index for Previous / Next
  const currentIndex = allItems.findIndex((it) => it.id === item.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < allItems.length - 1;

  const handlePrev = () => {
    if (hasPrev) onSelectItem(allItems[currentIndex - 1]);
  };

  const handleNext = () => {
    if (hasNext) onSelectItem(allItems[currentIndex + 1]);
  };

  // Keyboard navigation only — the old scroll-wheel "cruise" hijacked the
  // wheel inside a dense modal (review P1: scroll hijacking surprises
  // users), so ← → is the browse gesture.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, allItems]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
      className="fixed inset-0 z-50 bg-black/20 dark:bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8 animate-fadeIn"
    >
      {/* Floating circular close button, top right */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 size-10 rounded-full glass-pill text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white shadow-lg flex items-center justify-center z-50 hover:scale-105 active:scale-95 transition-all"
        aria-label="Close preview"
      >
        <X className="size-5" />
      </button>

      {/* Main Modal Chassis */}
      <div className="w-full max-w-[1040px] h-[86vh] glass-card rounded-2xl flex flex-col overflow-hidden relative animate-preview-modal">
        {/* Top Control Bar & Tabs inside modal */}
        <div className="h-12 px-5 border-b border-line bg-white/40 dark:bg-white/[0.03] backdrop-blur-md flex items-center justify-between shrink-0">
          {/* Tabs */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('verdict')}
              className={`px-3 py-1.5 rounded-lg text-[13px] font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'verdict'
                  ? 'glass-pill text-neutral-900 dark:text-neutral-100 font-semibold shadow-2xs'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              <Check className="size-3.5 text-emerald-600" />
              <span>Verdict &amp; Fit</span>
            </button>

            <button
              onClick={() => setActiveTab('docs')}
              className={`px-3 py-1.5 rounded-lg text-[13px] font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'docs'
                  ? 'glass-pill text-neutral-900 dark:text-neutral-100 font-semibold shadow-2xs'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              <Globe className="size-3.5 text-emerald-500" />
              <span>Specs &amp; Links</span>
            </button>
          </div>

          {/* Shortcut hint */}
          <div className="hidden md:flex items-center gap-2 text-[13px] font-mono text-neutral-600 dark:text-neutral-400">
            <span className="text-sky-800 dark:text-sky-400 font-medium">← → to browse</span>
            <span>•</span>
            <span className="bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-neutral-600 dark:text-neutral-300">
              {currentIndex + 1} / {allItems.length}
            </span>
            <span>•</span>
            <span>Esc to close</span>
          </div>
        </div>

        {/* Modal Body Canvas */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-surface">
          {/* TAB 1: VERDICT & FIT — real editorial fields only */}
          {activeTab === 'verdict' && (
            <div className="space-y-4 max-w-[760px]">
              {/* Status row */}
              <div className="flex items-center gap-2 flex-wrap">
                {statusPill}
                {getQualityPill(item)}
                {fresh.label && (
                  <span
                    title={`Last reviewed ${item.last_reviewed}`}
                    className="text-[13px] font-mono text-neutral-500 dark:text-neutral-400"
                  >
                    ● {fresh.label}
                  </span>
                )}
              </div>

              {/* Verdict */}
              {item.verdict ? (
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Verdict
                    </span>
                    <span className="text-[13px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                      {item.verdict.replace(/-/g, ' ')}
                    </span>
                  </div>
                  {item.verdict_rationale && (
                    <p className="mt-2 text-[14px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {item.verdict_rationale}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-[13px] text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-900/40 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl p-4">
                  No editorial verdict recorded for this entry yet. Check the content
                  status above, or open the full entry for what the record does contain.
                </p>
              )}

              {/* Best when / Avoid when — real schema fields, honest empty state */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
                  <h3 className="font-semibold text-[14px] text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-600" />
                    Best when
                  </h3>
                  {bestWhen && bestWhen.length > 0 ? (
                    <ul className="space-y-1.5 text-[13px] text-neutral-700 dark:text-neutral-300">
                      {bestWhen.map((bf, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-600 mt-1">•</span>
                          <span>{bf}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
                      Not recorded for this entry type yet.
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/40 dark:bg-rose-950/20 space-y-2">
                  <h3 className="font-semibold text-[14px] text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                    <X className="size-4 text-rose-600" />
                    Avoid when
                  </h3>
                  {avoidWhen && avoidWhen.length > 0 ? (
                    <ul className="space-y-1.5 text-[13px] text-neutral-700 dark:text-neutral-300">
                      {avoidWhen.map((ai, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-rose-600 mt-1">•</span>
                          <span>{ai}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
                      Not recorded for this entry type yet.
                    </p>
                  )}
                </div>
              </div>

              {/* Pricing + review provenance */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 space-y-1.5">
                  <span className="text-[13px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Pricing
                  </span>
                  <p className="text-[13px] text-neutral-700 dark:text-neutral-300">
                    {item.pricing_detail || item.cost_model || 'Not recorded for this entry yet.'}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 space-y-1.5">
                  <span className="text-[13px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Review
                  </span>
                  <p className="text-[13px] text-neutral-700 dark:text-neutral-300">
                    {item.last_reviewed ? (
                      <>
                        Last reviewed <time dateTime={item.last_reviewed}>{item.last_reviewed}</time>
                        {item.reviewed_by ? (
                          <>
                            {' '}by{' '}
                            <strong>
                              {item.reviewed_by === 'ai-assisted'
                                ? 'the AI-assisted editorial pipeline'
                                : item.reviewed_by}
                            </strong>
                          </>
                        ) : null}
                        {fresh.label ? <> — {fresh.label}</> : null}
                      </>
                    ) : (
                      'Not yet reviewed — see content status above.'
                    )}
                  </p>
                </div>
              </div>

              {/* Real Getting Started lives on the pre-rendered entry page */}
              {entryHref && (
                <a
                  href={entryHref}
                  onClick={(e) => {
                    // The modal pushes the entry URL before this click, so
                    // the href can equal the current pathname. Force a real
                    // navigation/reload so main.tsx mounts the full entry.
                    if (window.location.pathname === entryHref) {
                      e.preventDefault();
                      window.location.reload();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                >
                  <BookOpen className="size-3.5" />
                  Read the full entry — Getting Started, use cases, strengths
                  <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          )}

          {/* TAB 2: SPECS & LINKS — real fields, no invented defaults */}
          {activeTab === 'docs' && (
            <div className="space-y-6">
              {/* Browser address frame with the real recorded URL */}
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-sm">
                <div className="h-9 px-3 bg-neutral-100 dark:bg-neutral-800/80 border-b border-neutral-200 dark:border-neutral-700/80 flex items-center gap-2 text-[13px] font-mono text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <div className="size-2.5 rounded-full bg-red-400" />
                    <div className="size-2.5 rounded-full bg-amber-400" />
                    <div className="size-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 mx-3 px-3 py-0.5 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 truncate">
                    {item.docs_url || item.url || item.github_url || 'no external link recorded yet'}
                  </div>
                  {(item.docs_url || item.github_url) && (
                    <a
                      href={item.docs_url || item.github_url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-neutral-900 dark:hover:text-white"
                    >
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </div>

                {/* Rendered documentation page */}
                <div className="p-6 bg-surface space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">{statusPill}</div>
                    <h2 className="text-[22px] font-bold text-neutral-900 dark:text-neutral-100">
                      {name}
                    </h2>
                    <p className="text-[14px] text-neutral-600 dark:text-neutral-300 leading-relaxed mt-1">
                      {desc}
                    </p>
                  </div>

                  {/* Metadata Specs Grid — "—" where the record has no value */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-neutral-100 dark:border-neutral-800 text-[13px]">
                    <div>
                      <div className="text-neutral-400 text-[13px] uppercase tracking-wider font-mono">Stars</div>
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">
                        {stars != null ? `★ ${stars.toLocaleString()}` : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-400 text-[13px] uppercase tracking-wider font-mono">License</div>
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">
                        {item.license || (item.open_source ? 'Open source' : '—')}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-400 text-[13px] uppercase tracking-wider font-mono">Language</div>
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">
                        {item.primary_language || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-400 text-[13px] uppercase tracking-wider font-mono">Maturity</div>
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">
                        {item.maturity || '—'}
                      </div>
                    </div>
                  </div>

                  {/* Ecosystem Role */}
                  {item.ecosystem_role && item.ecosystem_role.length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-semibold text-[13px] text-neutral-900 dark:text-neutral-100">
                        Ecosystem Role &amp; Purpose
                      </h3>
                      <p className="text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed bg-neutral-50 dark:bg-neutral-900/50 p-3 rounded-lg border border-neutral-100 dark:border-neutral-800">
                        {item.ecosystem_role.join(' ')}
                      </p>
                    </div>
                  )}

                  {/* Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-semibold text-[13px] text-neutral-900 dark:text-neutral-100">
                        Keywords &amp; Domains
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md text-[13px] font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Alternatives — links to the generated comparison page */}
                  {item.alternatives && item.alternatives.length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-semibold text-[13px] text-neutral-900 dark:text-neutral-100">
                        Alternatives
                      </h3>
                      <div className="flex flex-wrap gap-1.5 items-center">
                        {item.alternatives.map((alt) => (
                          <span
                            key={alt}
                            className="px-2 py-0.5 rounded-md text-[13px] font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                          >
                            {alt}
                          </span>
                        ))}
                        <a
                          href={`${getBase()}alternatives/${encodeURIComponent(item.id)}/`}
                          className="px-2 py-0.5 rounded-md text-[13px] font-semibold text-sky-700 dark:text-sky-400 hover:underline"
                        >
                          Compare →
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM DOCKED ACTION BAR */}
        <div className="h-14 px-5 border-t border-line bg-white/60 dark:bg-white/[0.03] backdrop-blur-md flex items-center justify-between shrink-0">
          {/* Left: Square Icon + Title + Description */}
          <div className="flex items-center gap-3 min-w-0 flex-1 mr-4">
            <div className="size-6 rounded-md bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center font-mono font-bold text-[13px] shrink-0 shadow-2xs">
              {initial}
            </div>
            <div className="truncate flex items-baseline gap-2">
              <span className="font-bold text-[14px] text-neutral-900 dark:text-neutral-100 shrink-0">
                {name}
              </span>
              <span className="text-[13px] text-neutral-500 dark:text-neutral-400 truncate hidden sm:inline">
                {desc}
              </span>
            </div>
          </div>

          {/* Right: Category • Domain, Heart, Prev/Next, Visit site button */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Category • Domain */}
            <span className="text-[13px] text-neutral-500 dark:text-neutral-400 hidden md:inline">
              {category} <span className="text-neutral-300 dark:text-neutral-600">•</span> {domain}
              {fresh.label && (
                <>
                  {' '}<span className="text-neutral-300 dark:text-neutral-600">•</span>{' '}
                  <span title={`Last reviewed ${item.last_reviewed}`}>{fresh.label}</span>
                </>
              )}
            </span>

            {/* Content status pill */}
            {statusPill}

            {/* Bookmark Heart (persisted to localStorage) */}
            <button
              onClick={toggleBookmark}
              title={isBookmarked ? 'Bookmarked' : 'Add to bookmarks'}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              aria-pressed={isBookmarked}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-500 transition-colors"
            >
              <Heart className={`size-4 ${isBookmarked ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrev}
                disabled={!hasPrev}
                title="Previous item (←)"
                aria-label="Previous entry"
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={!hasNext}
                title="Next item (→)"
                aria-label="Next entry"
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 disabled:opacity-30 transition-colors"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            {/* Visit-site pill button */}
            {(item.docs_url || item.github_url) && (
              <a
                href={item.docs_url || item.github_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 px-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[13px] font-medium flex items-center gap-1 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors shadow-2xs"
              >
                <span>Visit site</span>
                <ExternalLink className="size-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
