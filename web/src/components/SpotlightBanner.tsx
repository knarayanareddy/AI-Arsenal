import React, { useState } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { EntryItem } from '../types';

interface SpotlightBannerProps {
  onSelectItem: (item: EntryItem) => void;
  allDocs: EntryItem[];
}

// Spotlight shows real catalog entries resolved from the loaded dataset —
// no hand-typed descriptions, no fabricated star counts, no "SPONSORED"
// badge for entries nobody paid for (review finding: fake ad surface).
const SPOTLIGHT_SLIDES: { id: string; itemIds: [string, string] }[] = [
  { id: 'pair-1', itemIds: ['vllm', 'ollama'] },
  { id: 'pair-2', itemIds: ['langgraph', 'openclaw'] },
];

const formatStars = (stars?: number): string | null => {
  if (!stars || stars <= 0) return null;
  if (stars >= 1000) return `${(stars / 1000).toFixed(stars >= 10000 ? 0 : 1)}k`;
  return String(stars);
};

export const SpotlightBanner: React.FC<SpotlightBannerProps> = ({ onSelectItem, allDocs }) => {
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const resolve = (id: string): EntryItem | undefined => allDocs.find((d) => d.id === id);
  const currentPair = SPOTLIGHT_SLIDES[activeSlide];
  const pairItems = currentPair.itemIds
    .map(resolve)
    .filter((item): item is EntryItem => Boolean(item));

  // Data not loaded yet — render nothing rather than fake placeholders.
  if (pairItems.length === 0) return null;

  return (
    <div className="px-6 pt-6 pb-4">
      {/* Cards container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pairItems.map((item) => {
          const stars = formatStars(item.github_stars);
          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectItem(item);
                }
              }}
              role="button"
              tabIndex={0}
              className="group cursor-pointer bg-[#f0f9ff] dark:bg-[#061826] border border-[#d0ecfe] dark:border-[#0c314f] hover:border-sky-300 dark:hover:border-sky-500/50 rounded-2xl p-4.5 transition-all shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4 text-sky-600 dark:text-sky-400" />
                    <span className="font-semibold text-[14px] text-neutral-900 dark:text-neutral-100 group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                      {item.name || item.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-sky-600 dark:text-sky-400 uppercase bg-sky-100/70 dark:bg-sky-950/80 px-1.5 py-0.5 rounded">
                    Featured
                  </span>
                </div>

                <p className="text-[13px] text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4 line-clamp-3">
                  {item.description || item.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 text-[13px]">
                <span className="text-sky-600 dark:text-sky-400 font-medium flex items-center gap-1 group-hover:underline">
                  Explore preview
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                {stars && (
                  <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
                    ★ {stars}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide indicator dots */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {SPOTLIGHT_SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => setActiveSlide(i)}
            aria-label={`Slide ${i + 1}`}
            className={`size-1.5 rounded-full transition-all ${
              activeSlide === i 
                ? 'bg-neutral-800 dark:bg-neutral-200 w-3' 
                : 'bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
