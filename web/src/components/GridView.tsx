import React from 'react';
import { Star, ArrowUpRight, GitCompare } from 'lucide-react';
import { EntryItem } from '../types';
import { freshness, TONE_TEXT, TONE_DOT } from '../lib/freshness';
import { getQualityPill } from './ListView';

interface GridViewProps {
  items: EntryItem[];
  onSelectItem: (item: EntryItem) => void;
  compareIds?: string[];
  onToggleCompare?: (id: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  draft: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900',
  reviewed: 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-900',
  verified: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900',
};

export const GridView: React.FC<GridViewProps> = ({ items, onSelectItem, compareIds, onToggleCompare }) => {
  return (
    <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => {
        const name = item.name || item.title || item.id;
        const desc = item.description || item.summary || item.decision_summary || item.problem || '';
        const stars = item.github_stars;
        const initial = name.slice(0, 2).toUpperCase();
        const statusStyle = item.enrichment_status ? STATUS_STYLES[item.enrichment_status] : undefined;
        const fresh = freshness(item.last_reviewed);
        const bestFor = (item.best_when ?? item.best_for)?.[0];
        const avoidIf = (item.avoid_when ?? item.avoid_if)?.[0];

        return (
          <div
            key={item.id}
            onClick={() => onSelectItem(item)}
            className="group cursor-pointer rounded-xl border border-neutral-200 dark:border-neutral-800 bg-surface p-4 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all shadow-2xs hover:shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="size-7 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-mono font-bold text-[13px] shrink-0">
                    {initial}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[14px] text-neutral-900 dark:text-neutral-100 group-hover:text-sky-800 dark:group-hover:text-sky-400 transition-colors">
                      {name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {onToggleCompare && (
                    <button
                      type="button"
                      aria-pressed={compareIds?.includes(item.id) ?? false}
                      aria-label={`Compare ${name}`}
                      title="Add to comparison"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(item.id);
                      }}
                      className={`p-1 rounded border transition-all tap ${
                        compareIds?.includes(item.id)
                          ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300'
                          : 'border-neutral-200 dark:border-neutral-700 text-neutral-400 dark:text-neutral-500 opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                      }`}
                    >
                      <GitCompare className="size-3.5" />
                    </button>
                  )}
                  {fresh.days !== null && (
                    <span
                      title={`Last verified ${item.last_reviewed}`}
                      className={`inline-flex items-center gap-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${TONE_TEXT[fresh.tone ?? 'fresh']}`}
                    >
                      <span className={`size-1.5 rounded-full ${TONE_DOT[fresh.tone ?? 'fresh']}`} />
                      {fresh.days}d
                    </span>
                  )}
                  {getQualityPill(item)}
                  {statusStyle && (
                    <span
                      className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${statusStyle}`}
                      title={`Content status: ${item.enrichment_status}`}
                    >
                      {item.enrichment_status}
                    </span>
                  )}
                  {stars && stars > 0 ? (
                    <span className="flex items-center gap-1 text-[13px] font-mono text-neutral-400 dark:text-neutral-500">
                      <Star className="size-3 text-amber-500 fill-amber-500/20" />
                      {stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars}
                    </span>
                  ) : null}
                </div>
              </div>

              <p className="text-[13px] text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed mb-2">
                {desc}
              </p>

              {(bestFor || avoidIf) && (
                <div className="space-y-1 mb-2">
                  {bestFor && (
                    <p className="text-[13px] text-neutral-600 dark:text-neutral-400 line-clamp-2">
                      <span className="font-medium text-emerald-700 dark:text-emerald-400">Best for:</span>{' '}
                      {bestFor}
                    </p>
                  )}
                  {avoidIf && (
                    <p className="text-[13px] text-neutral-600 dark:text-neutral-400 line-clamp-2">
                      <span className="font-medium text-rose-700 dark:text-rose-400">Avoid when:</span>{' '}
                      {avoidIf}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800/80 text-[13px]">
              <span className="text-neutral-400 font-mono text-[13px]">
                {item.primary_language || item.license || (item.open_source ? 'open source' : '')}
              </span>
              <span className="text-sky-800 dark:text-sky-400 font-medium flex items-center gap-0.5 group-hover:underline">
                Preview
                <ArrowUpRight className="size-3" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
