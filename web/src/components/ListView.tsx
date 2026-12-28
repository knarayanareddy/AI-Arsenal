import React, { useState, useEffect, useRef } from 'react';
import { 
  Layers, 
  Star
} from 'lucide-react';
import { EntryItem, VerticalId } from '../types';
import { freshness, TONE_TEXT, TONE_DOT } from '../lib/freshness';
import { HoverPreviewCard } from './HoverPreviewCard';
import { GitCompare } from 'lucide-react';

interface SectionGroup {
  id: string;
  number: string;
  title: string;
  description: string;
  items: EntryItem[];
}

interface ListViewProps {
  items: EntryItem[];
  vertical: VerticalId;
  activeSection: string;
  onSelectItem: (item: EntryItem) => void;
  activeHoverItem?: EntryItem | null;
  onHoverItemChange?: (item: EntryItem | null) => void;
  compareIds?: string[];
  onToggleCompare?: (id: string) => void;
}

// Small content-status pill so readers can tell reviewed entries from
// unreviewed drafts at a glance (review quick win: "Show Draft badges").
function getStatusPill(status?: string): React.ReactNode {
  if (!status) return null;
  const styles: Record<string, string> = {
    draft: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900',
    reviewed: 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-900',
    verified: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900',
  };
  const style = styles[status];
  if (!style) return null;
  return (
    <span
      className={`hidden sm:inline-block text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${style}`}
      title={`Content status: ${status}`}
    >
      {status}
    </span>
  );
}

// Mechanical quality grade (completeness + freshness + link hygiene —
// docs/editorial-rubric.md). Letter is the visible text; the score and
// factor explanation live in the tooltip.
const QUALITY_STYLES: Record<string, string> = {
  A: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900',
  B: 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-900',
  C: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900',
  D: 'text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60 border-orange-200 dark:border-orange-900',
  F: 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-900',
};

export function getQualityPill(entry: { quality_grade?: string; quality_score?: number }): React.ReactNode {
  const grade = entry.quality_grade;
  if (!grade || !QUALITY_STYLES[grade]) return null;
  return (
    <span
      title={`Quality grade ${grade}${entry.quality_score != null ? ` · ${entry.quality_score}/100` : ''} — schema completeness, review freshness, link hygiene`}
      className={`hidden sm:inline-block text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${QUALITY_STYLES[grade]}`}
    >
      <span className="sr-only">Quality grade </span>
      {grade}
    </span>
  );
}

// Map entries to custom color and glyph
function getItemIcon(item: EntryItem) {
  const name = item.name || item.title || item.id;
  const initial = name.slice(0, 2).toUpperCase();
  const category = (item.category || item.subcategory || item.phase || '').toLowerCase();

  let bg = 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950';
  if (category.includes('agent')) bg = 'bg-sky-700 text-white';
  else if (category.includes('infer') || category.includes('runtime')) bg = 'bg-cyan-700 text-white';
  else if (category.includes('rag') || category.includes('vector')) bg = 'bg-emerald-700 text-white';
  else if (category.includes('fine') || category.includes('train')) bg = 'bg-violet-700 text-white';
  else if (category.includes('eval') || category.includes('guard')) bg = 'bg-amber-700 text-white';
  else if (category.includes('vision') || category.includes('multi')) bg = 'bg-rose-700 text-white';

  return { initial, bg };
}

export const ListView: React.FC<ListViewProps> = ({
  items,
  vertical,
  activeSection,
  onSelectItem,
  activeHoverItem,
  onHoverItemChange,
  compareIds,
  onToggleCompare,
}) => {
  // Group items into numbered sections
  const sectionGroups: SectionGroup[] = React.useMemo(() => {
    if (items.length === 0) return [];

    // Categorize items
    const groupsMap = new Map<string, { number: string; title: string; description: string; items: EntryItem[] }>();

    if (vertical === 'projects' || vertical === 'tools') {
      const defs = [
        {
          id: 'infer',
          number: '01',
          title: 'Inference Engines & Runtimes',
          description: 'High-throughput serving, continuous batching, CUDA kernels, and quantization.',
          match: (item: EntryItem) => {
            const str = `${item.category} ${item.subcategory} ${item.name} ${item.description} ${(item.tags || []).join(' ')}`.toLowerCase();
            return str.includes('infer') || str.includes('serving') || str.includes('runtime') || str.includes('vllm') || str.includes('tgi') || str.includes('ollama') || str.includes('quant');
          }
        },
        {
          id: 'agents',
          number: '02',
          title: 'Autonomous Agents & Multi-Agent Workflows',
          description: 'Agent orchestrators, tool execution, planning runtimes, and collaborative loops.',
          match: (item: EntryItem) => {
            const str = `${item.category} ${item.subcategory} ${item.name} ${item.description} ${(item.tags || []).join(' ')}`.toLowerCase();
            return str.includes('agent') || str.includes('autogen') || str.includes('crew') || str.includes('langgraph') || str.includes('swarm') || str.includes('mcp');
          }
        },
        {
          id: 'rag',
          number: '03',
          title: 'RAG & Vector Retrieval',
          description: 'Hybrid search, semantic chunking, vector databases, and neural rerankers.',
          match: (item: EntryItem) => {
            const str = `${item.category} ${item.subcategory} ${item.name} ${item.description} ${(item.tags || []).join(' ')}`.toLowerCase();
            return str.includes('rag') || str.includes('vector') || str.includes('retriev') || str.includes('embed') || str.includes('qdrant') || str.includes('chroma');
          }
        },
        {
          id: 'train',
          number: '04',
          title: 'Fine-Tuning & Model Training',
          description: 'Parameter-efficient fine-tuning (PEFT), LoRA, distillation, and RL alignment.',
          match: (item: EntryItem) => {
            const str = `${item.category} ${item.subcategory} ${item.name} ${item.description} ${(item.tags || []).join(' ')}`.toLowerCase();
            return str.includes('train') || str.includes('fine-tun') || str.includes('lora') || str.includes('unsloth') || str.includes('axolotl') || str.includes('trl');
          }
        },
        {
          id: 'eval',
          number: '05',
          title: 'Evals, Observability & Guardrails',
          description: 'Tracing, latency profiling, prompt security, hallucination detection, and benchmarks.',
          match: (item: EntryItem) => {
            const str = `${item.category} ${item.subcategory} ${item.name} ${item.description} ${(item.tags || []).join(' ')}`.toLowerCase();
            return str.includes('eval') || str.includes('observ') || str.includes('guard') || str.includes('trace') || str.includes('monitor') || str.includes('safety');
          }
        },
        {
          id: 'multimodal',
          number: '06',
          title: 'Multimodal, Vision & Voice',
          description: 'Vision-language models, document extraction, OCR, TTS, and spatial intelligence.',
          match: (item: EntryItem) => {
            const str = `${item.category} ${item.subcategory} ${item.name} ${item.description} ${(item.tags || []).join(' ')}`.toLowerCase();
            return str.includes('vision') || str.includes('multi') || str.includes('ocr') || str.includes('audio') || str.includes('speech') || str.includes('image');
          }
        },
      ];

      defs.forEach(d => groupsMap.set(d.id, { number: d.number, title: d.title, description: d.description, items: [] }));

      // Fallback group for rest
      groupsMap.set('ecosystem', {
        number: '07',
        title: 'Core Tooling & Infrastructure',
        description: 'Developer utilities, SDKs, tokenizers, and general production libraries.',
        items: []
      });

      items.forEach(item => {
        let placed = false;
        for (const def of defs) {
          if (def.match(item)) {
            groupsMap.get(def.id)?.items.push(item);
            placed = true;
            break;
          }
        }
        if (!placed) {
          groupsMap.get('ecosystem')?.items.push(item);
        }
      });
    } else {
      // General grouping by category or default
      const grouped = new Map<string, EntryItem[]>();
      items.forEach(item => {
        const cat = item.category || item.artifact_type || item.phase || 'general';
        if (!grouped.has(cat)) grouped.set(cat, []);
        grouped.get(cat)!.push(item);
      });

      let idx = 1;
      grouped.forEach((groupItems, cat) => {
        const numStr = String(idx).padStart(2, '0');
        const formattedTitle = cat.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        groupsMap.set(cat, {
          number: numStr,
          title: formattedTitle,
          description: `Curated ${cat} resources and references for production systems.`,
          items: groupItems
        });
        idx++;
      });
    }

    const result: SectionGroup[] = [];
    groupsMap.forEach((val, id) => {
      if (val.items.length > 0) {
        result.push({
          id,
          number: val.number,
          title: val.title,
          description: val.description,
          items: val.items
        });
      }
    });

    return result;
  }, [items, vertical]);

  // ---- Incremental rendering (review P1: the full list mounted every row
  // at once — 511 projects, 500+ tools in one pass). Budget the DOM: render
  // the first CHUNK rows, grow when the sentinel scrolls into view, reset
  // on every filter/sort change. The data itself stays complete.
  const CHUNK = 60;
  const [renderLimit, setRenderLimit] = useState(CHUNK);
  useEffect(() => {
    setRenderLimit(CHUNK);
  }, [items]);

  const { renderGroups, hiddenCount } = React.useMemo(() => {
    let budget = renderLimit;
    const groups: SectionGroup[] = [];
    for (const g of sectionGroups) {
      if (budget <= 0) break;
      const slice = g.items.slice(0, budget);
      budget -= slice.length;
      groups.push({ ...g, items: slice });
    }
    const rendered = groups.reduce((n, g) => n + g.items.length, 0);
    return { renderGroups: groups, hiddenCount: Math.max(0, items.length - rendered) };
  }, [sectionGroups, renderLimit, items.length]);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (hiddenCount <= 0) return;
    if (typeof IntersectionObserver === 'undefined') {
      setRenderLimit(items.length); // no observer: show everything
      return;
    }
    const node = sentinelRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setRenderLimit((prev) => prev + CHUNK);
      },
      { rootMargin: '400px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [hiddenCount, items.length]);

  const [hoveredItem, setHoveredItem] = useState<EntryItem | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const hideTimeoutRef = useRef<any>(null);

  const handleRowMouseEnter = (item: EntryItem, e: React.MouseEvent) => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    setHoveredItem(item);
    setMousePos({ x: e.clientX, y: e.clientY });
    if (onHoverItemChange) onHoverItemChange(item);
  };

  const handleRowMouseMove = (item: EntryItem, e: React.MouseEvent) => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    setMousePos({ x: e.clientX, y: e.clientY });
    if (!hoveredItem || hoveredItem.id !== item.id) {
      setHoveredItem(item);
      if (onHoverItemChange) onHoverItemChange(item);
    }
  };

  const handleRowMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setHoveredItem(null);
      if (onHoverItemChange) onHoverItemChange(null);
    }, 120);
  };

  // Scroll detection to update active item in real-time as user scrolls down the list
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rowElements = document.querySelectorAll<HTMLElement>('[data-item-id]');
          if (rowElements.length === 0) {
            ticking = false;
            return;
          }

          const targetY = window.innerHeight * 0.35; // focal point in upper viewport
          let closestItem: EntryItem | null = null;
          let minDistance = Infinity;

          rowElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const dist = Math.abs(rect.top - targetY);
            if (dist < minDistance && rect.bottom > 0 && rect.top < window.innerHeight) {
              minDistance = dist;
              const id = el.getAttribute('data-item-id');
              const found = items.find((it) => it.id === id);
              if (found) closestItem = found;
            }
          });

          if (closestItem && onHoverItemChange) {
            onHoverItemChange(closestItem);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items, onHoverItemChange]);

  if (items.length === 0) {
    return (
      <div className="py-24 text-center text-dim">
        <p className="text-[14px]">No entries match your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-4 space-y-10 relative">
      {/* Freshness legend — the NNd chip is colour-coded; this states what
          the colours mean and that the date is the last editorial review
          (review P1: colour-only meaning, unexplained). */}
      <div
        className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-mono text-dim dark:text-neutral-500 -mb-6"
        aria-label="Freshness legend"
      >
        <span title="Reviewed within the last 30 days">
          <span className="inline-block size-1.5 rounded-full bg-emerald-500 mr-1 align-middle" />
          ≤30d fresh
        </span>
        <span title="Reviewed 31–90 days ago">
          <span className="inline-block size-1.5 rounded-full bg-amber-500 mr-1 align-middle" />
          31–90d aging
        </span>
        <span title="Not reviewed in over 90 days">
          <span className="inline-block size-1.5 rounded-full bg-rose-500 mr-1 align-middle" />
          &gt;90d stale
        </span>
        <span>
          · NNd = days since last editorial review
        </span>
      </div>
      {renderGroups.map((section) => (
        <section key={section.id} id={section.id} className="space-y-2">
          {/* Section header: number, title, description */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-2.5 pb-2 border-b border-neutral-100 dark:border-neutral-800/80">
            <span className="font-mono text-[13px] text-dim dark:text-neutral-500 font-medium">
              {section.number}
            </span>
            <h2 className="text-[15px] font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              {section.title}
            </h2>
            <span className="text-[13px] text-muted dark:text-neutral-400 font-normal">
              {section.description}
            </span>
          </div>

          {/* Section items: one-line rows */}
          <div className="divide-y divide-neutral-100/60 dark:divide-neutral-900/60">
            {section.items.map((item) => {
              const { initial, bg } = getItemIcon(item);
              const name = item.name || item.title || item.id;
              const desc = item.description || item.summary || item.decision_summary || item.problem || '';
              const stars = item.github_stars;
              const isHovered = (hoveredItem?.id === item.id) || (activeHoverItem?.id === item.id);
              const statusPill = getStatusPill(item.enrichment_status);
              const qualityPill = getQualityPill(item);
              const fresh = freshness(item.last_reviewed);
              const bestFor = (item.best_when ?? item.best_for)?.[0];

              return (
                <div
                  key={item.id}
                  data-item-id={item.id}
                  onClick={() => onSelectItem(item)}
                  onMouseEnter={(e) => handleRowMouseEnter(item, e)}
                  onMouseMove={(e) => handleRowMouseMove(item, e)}
                  onMouseLeave={handleRowMouseLeave}
                  className={`group cursor-pointer py-2.5 px-3 -mx-2 rounded-xl flex items-center justify-between gap-3 transition-all duration-200 ease-out ${
                    isHovered 
                      ? 'bg-neutral-900/[0.04] dark:bg-white/[0.06] backdrop-blur-xs border border-neutral-900/[0.06] dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] scale-[1.002]' 
                      : 'hover:bg-neutral-900/[0.025] dark:hover:bg-white/[0.035] border border-transparent'
                  }`}
                >
                  {/* Left: Icon, Name, Dot, Description */}
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {/* Custom square icon */}
                    <div className={`size-6 rounded-md ${bg} flex items-center justify-center font-mono font-bold text-[13px] shrink-0 shadow-2xs`}>
                      {initial}
                    </div>

                    {/* Title — truncates before it can push row badges out of view. */}
                    <span
                      title={name}
                      className={`font-semibold text-[14px] shrink-0 max-w-[10rem] truncate transition-colors ${
                        isHovered
                          ? 'text-sky-800 dark:text-sky-400'
                          : 'text-neutral-900 dark:text-neutral-100 group-hover:text-sky-800 dark:group-hover:text-sky-400'
                      }`}
                    >
                      {name}
                    </span>

                    {/* Content status (draft/reviewed/verified) — review quick win */}
                    {statusPill}
                    {qualityPill}

                    {/* Middle dot */}
                    <span className="text-dim dark:text-neutral-600 select-none">•</span>

                    {/* Description */}
                    <span className="min-w-0 flex-1 text-[13px] text-muted dark:text-neutral-400 truncate">
                      {desc}
                      {bestFor && (
                        <span className="text-dim dark:text-neutral-500">
                          {' '}&nbsp;— Best for: {bestFor}
                        </span>
                      )}
                    </span>
                  </div>

                  {/* Right: stats stay in flow; action buttons overlay on hover
                      instead of reserving invisible width that clips row badges. */}
                  <div className="relative flex items-center gap-2.5 shrink-0">
                    {fresh.days !== null && (
                      <span
                        title={`Last verified ${item.last_reviewed}`}
                        className={`hidden sm:inline-flex items-center gap-1 text-[13px] font-mono px-2 py-0.5 rounded-md glass-pill ${TONE_TEXT[fresh.tone ?? 'fresh']}`}
                      >
                        <span className={`size-1.5 rounded-full ${TONE_DOT[fresh.tone ?? 'fresh']}`} />
                        {fresh.days}d
                      </span>
                    )}

                    {stars && stars > 0 && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[13px] font-mono text-muted dark:text-neutral-400 glass-pill px-2 py-0.5 rounded-md">
                        <Star className="size-3 text-amber-500 fill-amber-500/30" />
                        {stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars}
                      </span>
                    )}

                    {item.primary_language && (
                      <span className="hidden md:inline-block text-[13px] font-mono text-muted dark:text-neutral-400 px-2 py-0.5 rounded-md glass-pill">
                        {item.primary_language}
                      </span>
                    )}

                    <div className="pointer-events-none absolute right-0 top-1/2 z-10 flex -translate-y-1/2 items-center gap-1.5 rounded-lg border border-line bg-white/95 px-1.5 py-1 opacity-0 shadow-xs backdrop-blur-sm transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100 dark:bg-[#0c0d12]/95">
                      {/* Compare toggle (tray: pick 2–4 → side-by-side) */}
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
                          className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full border transition-all tap ${
                            compareIds?.includes(item.id)
                              ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300'
                              : 'border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-500'
                          }`}
                        >
                          <GitCompare className="size-3" />
                          {compareIds?.includes(item.id) ? 'Selected' : 'Compare'}
                        </button>
                      )}

                      {/* Preview hint */}
                      <span className="flex items-center gap-1.5 text-[13px] font-mono text-sky-800 dark:text-sky-400 glass-pill px-2.5 py-0.5 rounded-full">
                        <Layers className="size-3" />
                        Preview ⌘ E
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {/* Incremental-render sentinel: intersecting loads the next chunk. */}
      {hiddenCount > 0 && (
        <div
          ref={sentinelRef}
          className="py-6 text-center text-[13px] font-mono text-dim dark:text-neutral-500"
        >
          Showing {items.length - hiddenCount} of {items.length} — scroll for more
        </div>
      )}

      {/* Floating Hover & Scroll Preview Popover Card */}
      {hoveredItem && (
        <HoverPreviewCard
          item={hoveredItem}
          position={mousePos}
          visible={!!hoveredItem}
        />
      )}
    </div>
  );
};
