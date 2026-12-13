import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Sidebar, SectionCategory } from './components/Sidebar';
import { Header } from './components/Header';
import { SpotlightBanner } from './components/SpotlightBanner';
import { ListView } from './components/ListView';
import { GridView } from './components/GridView';
import { SplitPreviewPane } from './components/SplitPreviewPane';
import { PreviewModal } from './components/PreviewModal';
import { FloatingAdPill } from './components/FloatingAdPill';
import { CommandPalette } from './components/CommandPalette';
import { SubmitModal } from './components/SubmitModal';
import { AgentModal } from './components/AgentModal';
import { VerticalId, EntryItem } from './types';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import Lenis from 'lenis';
import { parsePath, getBase, entryPath, itemMatchesCollection, EntryRoute } from './router';
// Single source of truth for every count shown in the UI — imported at build
// time from the generated data layer so the sidebar can never disagree with
// data/stats.json (review finding: hand-typed counts drifted to 199/201/200+).
import statsData from '../../data/stats.json';

// Collections are loaded through loadCollection() (below) so the vertical
// loaders, the project/tool prefetch, and deep links all share one in-flight
// request per file instead of fetching the same JSON two or three times.
export const App: React.FC = () => {
  const [activeVertical, setActiveVertical] = useState<VerticalId>('projects');
  const [activeSection, setActiveSection] = useState<string>('');
  const [viewMode, setViewMode] = useState<'list' | 'split' | 'grid'>('split');
  const [activeScrollItem, setActiveScrollItem] = useState<EntryItem | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // Initialize Lenis smooth momentum scrolling (skipped when the user has
  // asked the OS for reduced motion — see review a11y finding).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.12,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Data states
  const [verticalData, setVerticalData] = useState<Record<VerticalId, EntryItem[]>>({
    projects: [],
    tools: [],
    papers: [],
    architectures: [],
    tips: [],
    guides: [],
    benchmarks: [],
    people: [],
  });

  const [counts] = useState<Record<VerticalId, number>>({
    projects: statsData.entries.projects,
    tools: statsData.entries.tools,
    papers: statsData.entries.papers,
    architectures: statsData.entries.architectures,
    tips: statsData.entries.tips,
    guides: statsData.entries.guides,
    benchmarks: statsData.entries.benchmarks,
    people: statsData.entries.people,
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  // Modals
  const [selectedItem, setSelectedItem] = useState<EntryItem | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [agentModalOpen, setAgentModalOpen] = useState<boolean>(false);
  const [submitModalOpen, setSubmitModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // ---- Collection loading (shared by verticals, prefetch, deep links) ----
  const collectionCache = useRef<Record<string, EntryItem[]>>({});
  const collectionInflight = useRef<Record<string, Promise<EntryItem[]>>>({});
  const loadCollection = (collection: string): Promise<EntryItem[]> => {
    const cached = collectionCache.current[collection];
    if (cached) return Promise.resolve(cached);
    const inflight = collectionInflight.current[collection];
    if (inflight) return inflight;
    const url = `${getBase()}data/${collection}.json`;
    const promise = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
      })
      .then((data) => {
        const items: EntryItem[] = data.items || data;
        collectionCache.current[collection] = items;
        delete collectionInflight.current[collection];
        return items;
      })
      .catch((err) => {
        delete collectionInflight.current[collection];
        throw err;
      });
    collectionInflight.current[collection] = promise;
    return promise;
  };

  // ---- Per-entry URLs (SSG: dist/{collection}/{id}/index.html) ----------
  const [initialRoute] = useState<EntryRoute | null>(
    () => parsePath(window.location.pathname).route
  );

  // Keep the pathname in sync with the open entry (and back to the site root
  // when it closes). Compared against the current pathname so route-driven
  // selections (initial load, popstate) never push a duplicate entry.
  useEffect(() => {
    const { base, route } = parsePath(window.location.pathname);
    if (selectedItem) {
      const target = entryPath(selectedItem.entry_type, selectedItem.id);
      if (target && target !== window.location.pathname) {
        window.history.pushState({}, '', target);
      }
    } else if (route) {
      window.history.pushState({}, '', base);
    }
  }, [selectedItem]);

  // Theme synchronization (Default is Light Mode to match Designeer)
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Keyboard shortcuts: Cmd+K and Cmd+E
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'e') {
        e.preventDefault();
        setSelectedItem((prev) => {
          if (prev) return null; // toggle close
          const currentList = verticalData[activeVertical] || [];
          return currentList[0] || null;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVertical, verticalData]);

  // Load current vertical data
  useEffect(() => {
    if (verticalData[activeVertical].length > 0) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(null);
    loadCollection(activeVertical)
      .then((items) => {
        setVerticalData((prev) => ({
          ...prev,
          [activeVertical]: items,
        }));
        setLoading(false);
      })
      .catch((err) => {
        console.error(`Error loading ${activeVertical}:`, err);
        setLoadError(`Could not load the ${activeVertical} dataset (data/${activeVertical}.json).`);
        setLoading(false);
      });
  }, [activeVertical, reloadTick]);

  // Pre-fetch projects and tools for immediate search
  useEffect(() => {
    if (verticalData.projects.length === 0) {
      loadCollection('projects')
        .then((items) => {
          setVerticalData((prev) => ({ ...prev, projects: items }));
        })
        .catch((err) => console.warn('Prefetch of projects dataset failed:', err));
    }
    if (verticalData.tools.length === 0) {
      loadCollection('tools')
        .then((items) => {
          setVerticalData((prev) => ({ ...prev, tools: items }));
        })
        .catch((err) => console.warn('Prefetch of tools dataset failed:', err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const allLoadedItems = useMemo(() => {
    return Object.values(verticalData).flat();
  }, [verticalData]);

  const currentItems = verticalData[activeVertical] || [];

  // Deep link: open the entry the URL points at (waits for the prefetch of
  // vertical collections; loads the file on demand for the other collections).
  useEffect(() => {
    if (!initialRoute) return;
    const find = (items: EntryItem[]) =>
      items.find(
        (i) => i.id === initialRoute.id && itemMatchesCollection(i, initialRoute.collection)
      );
    const loaded = find(allLoadedItems);
    if (loaded) {
      setSelectedItem(loaded);
      return;
    }
    loadCollection(initialRoute.collection)
      .then((items) => {
        const found = find(items);
        if (found) setSelectedItem(found);
        else
          console.warn(
            `Deep link: entry "${initialRoute.id}" not found in ${initialRoute.collection}`
          );
      })
      .catch((err) => console.warn('Deep link: collection load failed', err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialRoute, allLoadedItems]);

  // Browser back/forward re-applies the route.
  useEffect(() => {
    const onPopState = () => {
      const { route } = parsePath(window.location.pathname);
      if (!route) {
        setSelectedItem(null);
        return;
      }
      const find = (items: EntryItem[]) =>
        items.find((i) => i.id === route.id && itemMatchesCollection(i, route.collection));
      const loaded = find(allLoadedItems);
      if (loaded) {
        setSelectedItem(loaded);
        return;
      }
      loadCollection(route.collection)
        .then((items) => {
          const found = find(items);
          if (found) setSelectedItem(found);
          else console.warn(`History: entry "${route.id}" not found in ${route.collection}`);
        })
        .catch((err) => console.warn('History: collection load failed', err));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allLoadedItems]);

  // Normalized search haystack for section matching. Papers carry title/tldr
  // instead of name/description and tools carry phase/stack/job instead of
  // category — the old matcher read only name+description and silently
  // matched "undefined" for half the catalog.
  const itemHaystack = (item: EntryItem): string =>
    [
      item.name,
      item.title,
      item.description,
      item.summary,
      item.tldr,
      item.category,
      item.subcategory,
      item.phase,
      ...(item.tags || []),
      ...(item.stack || []),
      ...(item.job || []),
      ...(item.domain || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

  // Section definitions: word-boundary matchers over real fields. Counts are
  // computed from the loaded data below — never hand-typed (review P0).
  const SECTION_DEFS: Partial<Record<VerticalId, { id: string; name: string; test: (t: string) => boolean }[]>> = {
    projects: [
      { id: 'infer', name: 'Inference Engines', test: (t) => /\b(infer\w*|serving|vllm|runtime|quant\w*|batch)\b/.test(t) },
      { id: 'agents', name: 'Autonomous Agents', test: (t) => /\b(agent\w*|autogen|crew|langgraph|swarm)\b/.test(t) },
      { id: 'rag', name: 'RAG & Retrieval', test: (t) => /\b(rag|vector|retriev\w*|embed\w*|knowledge)\b/.test(t) },
      { id: 'train', name: 'Fine-Tuning & Weights', test: (t) => /\b(train\w*|fine-tun\w*|lora|unsloth|weights)\b/.test(t) },
      { id: 'eval', name: 'Evals & Guardrails', test: (t) => /\b(eval\w*|observ\w*|guard\w*|trace\w*|safety)\b/.test(t) },
      { id: 'multimodal', name: 'Multimodal & Vision', test: (t) => /\b(vision|multimodal|multi-modal|ocr|image|visual)\b/.test(t) },
    ],
    tools: [
      { id: 'cli', name: 'Developer CLI & IDE', test: (t) => /\b(cli|terminal|ide|lsp|dx)\b/.test(t) },
      { id: 'observability', name: 'Observability & Tracing', test: (t) => /\b(observ\w*|trace\w*|monitor\w*|logging)\b/.test(t) },
      { id: 'prompt', name: 'Prompt Engineering', test: (t) => /\b(prompt|dspy)\b/.test(t) },
      { id: 'orchestration', name: 'Workflow Orchestration', test: (t) => /\b(orchestrat\w*|workflow|dag)\b/.test(t) },
      { id: 'quant', name: 'Model Registry & Quant', test: (t) => /\b(quant\w*|gguf|ggml|registry)\b/.test(t) },
    ],
    papers: [
      { id: 'reasoning', name: 'Reasoning & CoT', test: (t) => /\b(reason\w*|chain-of-thought|cot|planning)\b/.test(t) },
      { id: 'attention', name: 'Attention & Architecture', test: (t) => /\b(attention|transformer|mixture-of-experts|moe|architecture)\b/.test(t) },
      { id: 'alignment', name: 'Alignment & RLHF', test: (t) => /\b(align\w*|rlhf|preference|safety)\b/.test(t) },
      { id: 'compression', name: 'Quantization & Speed', test: (t) => /\b(quantiz\w*|prun\w*|distill\w*|compression|speculative)\b/.test(t) },
    ],
    architectures: [
      { id: 'agent-patterns', name: 'Agent Workflows', test: (t) => /\b(agent\w*|workflow|planning|tool-use)\b/.test(t) },
      { id: 'hybrid-rag', name: 'Hybrid RAG', test: (t) => /\b(rag|retriev\w*|hybrid)\b/.test(t) },
      { id: 'speculative', name: 'Speculative Decoding', test: (t) => /\b(speculative|draft|decoding)\b/.test(t) },
    ],
  };
  const sectionDefs = SECTION_DEFS[activeVertical] || [];

  // Dynamic sections computation for Sidebar based on activeVertical
  const sidebarSections: SectionCategory[] = useMemo(() => {
    const total = counts[activeVertical] || currentItems.length;
    const allLabel =
      activeVertical === 'projects'
        ? 'All Projects'
        : activeVertical === 'tools'
          ? 'All Tools'
          : activeVertical === 'papers'
            ? 'All Papers'
            : activeVertical === 'architectures'
              ? 'All Patterns'
              : `All ${activeVertical.charAt(0).toUpperCase() + activeVertical.slice(1)}`;
    const all = { id: 'all', name: allLabel, count: total };
    if (sectionDefs.length === 0) return [all];
    return [
      all,
      ...sectionDefs.map((sec) => ({
        id: sec.id,
        name: sec.name,
        count: currentItems.filter((item) => sec.test(itemHaystack(item))).length,
      })),
    ];
  }, [activeVertical, counts, currentItems, sectionDefs]);

  // Filter items by activeSection if selected (word-boundary matchers above)
  const filteredItems = useMemo(() => {
    if (!activeSection || activeSection === 'all') return currentItems;
    const def = sectionDefs.find((sec) => sec.id === activeSection);
    if (!def) return currentItems;
    return currentItems.filter((item) => def.test(itemHaystack(item)));
  }, [currentItems, activeSection, sectionDefs]);

  const totalCatalogEntries = useMemo(() => {
    return Object.values(counts).reduce((a, b) => a + b, 0);
  }, [counts]);

  return (
    <div className="min-h-screen text-neutral-900 dark:text-neutral-100 font-sans selection:bg-sky-500 selection:text-white">
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Centered Chassis matching Designeer */}
      <div className="max-w-[1320px] mx-auto min-h-screen bg-white/95 dark:bg-[#0c0d12]/95 border-x border-black/[0.06] dark:border-white/[0.07] flex shadow-xs relative">
        {/* Left Rail Sidebar */}
        <Sidebar
          activeVertical={activeVertical}
          onSelectVertical={(vert) => {
            setActiveVertical(vert);
            setActiveSection('');
            setMobileMenuOpen(false);
          }}
          activeSection={activeSection}
          onSelectSection={(sec) => setActiveSection(sec)}
          counts={counts}
          totalCount={totalCatalogEntries}
          sections={sidebarSections}
          onOpenAgentModal={() => setAgentModalOpen(true)}
          onOpenSubmitModal={() => setSubmitModalOpen(true)}
          className={`${mobileMenuOpen ? 'fixed inset-y-0 left-0 z-50 flex shadow-2xl' : 'hidden lg:flex'}`}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 min-h-screen bg-white dark:bg-[#0c0d12]">
          {/* Top Header Bar */}
          <Header
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            onOpenExplorePreview={() => {
              const currentList = filteredItems.length > 0 ? filteredItems : currentItems;
              if (currentList.length > 0) setSelectedItem(currentList[0]);
            }}
            onOpenSubmitModal={() => setSubmitModalOpen(true)}
            onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
            viewMode={viewMode}
            onToggleViewMode={setViewMode}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
          />

          {/* Top Spotlight Carousel Banner */}
          <SpotlightBanner onSelectItem={(it) => setSelectedItem(it)} allDocs={allLoadedItems} />

          {/* Subtle Divider */}
          <div className="h-px bg-neutral-200 dark:bg-neutral-800 mx-6" />

          {/* Main List or Split or Grid Section */}
          <div className="flex-1 pb-24">
            {loading ? (
              <div className="py-32 flex flex-col items-center justify-center gap-3 text-dim">
                <Loader2 className="size-6 animate-spin text-sky-500" />
                <span className="font-mono text-[13px]">Indexing {activeVertical} dataset...</span>
              </div>
            ) : loadError ? (
              <div className="py-32 flex flex-col items-center justify-center gap-3 px-6 text-center">
                <AlertTriangle className="size-6 text-amber-500" />
                <p className="text-[13px] font-mono text-muted dark:text-neutral-300 max-w-md">{loadError}</p>
                <p className="text-[13px] text-dim">The dataset file failed to load. Check your connection and retry.</p>
                <button
                  onClick={() => {
                    setLoadError(null);
                    setReloadTick((t) => t + 1);
                  }}
                  className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[13px] font-medium hover:bg-neutral-800 dark:hover:bg-neutral-100"
                >
                  <RefreshCw className="size-3.5" />
                  Retry
                </button>
              </div>
            ) : viewMode === 'split' ? (
              <div className="flex gap-4 items-start">
                {/* Left column: List view */}
                <div className="flex-1 min-w-0">
                  <ListView
                    items={filteredItems}
                    vertical={activeVertical}
                    activeSection={activeSection}
                    onSelectItem={(it) => setSelectedItem(it)}
                    activeHoverItem={activeScrollItem}
                    onHoverItemChange={(it) => {
                      if (it) setActiveScrollItem(it);
                    }}
                  />
                </div>

                {/* Right column: Sticky live auto-preview pane on scroll */}
                <div className="hidden xl:block w-[380px] shrink-0 pr-6 pt-3 sticky top-16 self-start">
                  <SplitPreviewPane
                    item={activeScrollItem || filteredItems[0] || null}
                    onOpenFullModal={(it) => setSelectedItem(it)}
                  />
                </div>
              </div>
            ) : viewMode === 'list' ? (
              <ListView
                items={filteredItems}
                vertical={activeVertical}
                activeSection={activeSection}
                onSelectItem={(it) => setSelectedItem(it)}
                activeHoverItem={activeScrollItem}
                onHoverItemChange={(it) => {
                  if (it) setActiveScrollItem(it);
                }}
              />
            ) : (
              <GridView
                items={filteredItems}
                onSelectItem={(it) => setSelectedItem(it)}
              />
            )}
          </div>
        </main>
      </div>

      {/* Live Interactive Preview Modal (⌘ E / Row Click) */}
      {selectedItem && (
        <PreviewModal
          item={selectedItem}
          allItems={filteredItems.length > 0 ? filteredItems : currentItems}
          onClose={() => setSelectedItem(null)}
          onSelectItem={(it) => setSelectedItem(it)}
        />
      )}

      {/* Floating Featured Pill */}
      <FloatingAdPill onSelectItem={(it) => setSelectedItem(it)} allDocs={allLoadedItems} />

      {/* Global Cmd+K Search Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        allDocs={allLoadedItems}
        onSelectItem={(it) => setSelectedItem(it)}
      />

      {/* Submit Resource Modal */}
      <SubmitModal
        isOpen={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
      />

      {/* WebMCP Agent API Console Modal */}
      <AgentModal
        isOpen={agentModalOpen}
        onClose={() => setAgentModalOpen(false)}
        allDocs={allLoadedItems}
      />
    </div>
  );
};
export default App;
