import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Sidebar, SectionCategory } from './components/Sidebar';
import { Header } from './components/Header';
import { SpotlightBanner } from './components/SpotlightBanner';
import { ListView } from './components/ListView';
import { GridView } from './components/GridView';
import { SplitPreviewPane } from './components/SplitPreviewPane';
import { PreviewModal } from './components/PreviewModal';
import { CommandPalette } from './components/CommandPalette';
import { SubmitModal } from './components/SubmitModal';
import { AgentModal } from './components/AgentModal';
import { VerticalId, EntryItem } from './types';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import Lenis from 'lenis';
import { parsePath, getBase, entryPath, itemMatchesCollection, EntryRoute } from './router';
import { FilterBar } from './components/FilterBar';
import { freshness } from './lib/freshness';
import { sortItems, SortMode } from './lib/sort';
import { buildCollectionSearch, searchItems } from './lib/search';
import { addCompareSelection, COMPARE_CAP } from './lib/compare';
import { CompareTray } from './components/CompareTray';
import { CompareModal } from './components/CompareModal';
import { HeroTasks, TaskId } from './components/HeroTasks';
// Single source of truth for every count shown in the UI — imported at build
// time from the generated data layer so the sidebar can never disagree with
// data/stats.json (review finding: hand-typed counts drifted to 199/201/200+).
import statsData from '../../data/stats.json';

// Collections are loaded through loadCollection() (below) so the vertical
// loaders, the project/tool prefetch, and deep links all share one in-flight
// request per file instead of fetching the same JSON two or three times.
interface CatalogFilters {
  q: string;
  maturity: string;
  language: string;
  license: string;
  cost: string;
  reviewed: string;
}

const FILTER_PARAMS: Record<keyof CatalogFilters, string> = {
  q: 'q',
  maturity: 'maturity',
  language: 'lang',
  license: 'license',
  cost: 'cost',
  reviewed: 'reviewed',
};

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
  // Compare tray (review: pick 2–4 → side-by-side). Selection is scoped to
  // the active vertical — switching sections clears it.
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // ---- Collection loading (shared by verticals, prefetch, deep links) ----
  const collectionCache = useRef<Record<string, EntryItem[]>>({});
  const collectionInflight = useRef<Record<string, Promise<EntryItem[]>>>({});
  const loadCollection = (collection: string): Promise<EntryItem[]> => {
    const cached = collectionCache.current[collection];
    if (cached) return Promise.resolve(cached);
    const inflight = collectionInflight.current[collection];
    if (inflight) return inflight;
    const url = `${getBase()}data/list/${collection}.json`;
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

  // Collection-root URLs (SSG: dist/{collection}/index.html): opening
  // /tools/ directly should land on the Tools vertical, not the default.
  const [initialCollection] = useState<VerticalId | null>(() => {
    if (parsePath(window.location.pathname).route) return null;
    const segs = window.location.pathname.split('/').filter(Boolean);
    const last = segs[segs.length - 1];
    const verticals: VerticalId[] = [
      'projects', 'tools', 'papers', 'architectures',
      'tips', 'guides', 'benchmarks', 'people',
    ];
    return (verticals as string[]).includes(last) ? (last as VerticalId) : null;
  });
  useEffect(() => {
    if (initialCollection) setActiveVertical(initialCollection);
  }, [initialCollection]);

  // Keep the pathname in sync with the open entry (and back to the site root
  // when it closes). Compared against the current pathname so route-driven
  // selections (initial load, popstate) never push a duplicate entry.
  useEffect(() => {
    const { base, route } = parsePath(window.location.pathname);
    if (selectedItem) {
      const target = entryPath(selectedItem.entry_type, selectedItem.id);
      if (target && target !== window.location.pathname) {
        window.history.pushState({}, '', target + window.location.search);
      }
    } else if (route) {
      window.history.pushState({}, '', base + window.location.search);
    }
  }, [selectedItem]);

  // Theme synchronization (light mode is the default)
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

  useEffect(() => {
    setCompareIds([]);
    setCompareModalOpen(false);
  }, [activeVertical]);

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

  // Warm projects + tools AFTER first paint (review P1: "both prefetched
  // on load — ~2.2 MB raw"). First load now fetches only the active
  // vertical; the idle prefetch keeps Spotlight/palette hydration warm
  // without competing with the initial render.
  const prefetchStartedRef = useRef(false);
  useEffect(() => {
    // Wait until the first vertical has actually loaded and painted —
    // requestIdleCallback alone fires while the first fetch is still in
    // flight (idle = no CPU work, not "everything loaded").
    if (loading || prefetchStartedRef.current) return;
    prefetchStartedRef.current = true;
    const run = () => {
      if (verticalData.projects.length === 0) {
        loadCollection('projects')
          .then((items) => setVerticalData((prev) => ({ ...prev, projects: items })))
          .catch((err) => console.warn('Prefetch of projects dataset failed:', err));
      }
      if (verticalData.tools.length === 0) {
        loadCollection('tools')
          .then((items) => setVerticalData((prev) => ({ ...prev, tools: items })))
          .catch((err) => console.warn('Prefetch of tools dataset failed:', err));
      }
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const hasIdle = typeof w.requestIdleCallback === 'function';
    const ric = hasIdle
      ? w.requestIdleCallback!(run, { timeout: 4000 })
      : window.setTimeout(run, 3000);
    return () => {
      if (hasIdle) w.cancelIdleCallback?.(ric);
      else window.clearTimeout(ric);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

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

  // Sections are derived from real taxonomy facets (category / phase / job)
  // instead of substring guesses over titles (review finding: "compute
  // sidebar sections from taxonomy facets"). Counts come from the loaded
  // data — never hand-typed.
  const SECTION_FACET: Partial<Record<VerticalId, 'category' | 'phase' | 'job'>> = {
    projects: 'category',
    tools: 'job',
    papers: 'phase',
    architectures: 'category',
    tips: 'phase',
    benchmarks: 'category',
    // guides and people carry no shared facet field; they show the neutral
    // "All" section only rather than a fabricated grouping.
  };

  const facetValues = (item: EntryItem, facet: 'category' | 'phase' | 'job'): string[] => {
    const raw = item[facet];
    if (Array.isArray(raw)) return raw.filter((v): v is string => typeof v === 'string');
    return typeof raw === 'string' && raw ? [raw] : [];
  };

  const prettyFacet = (value: string): string => {
    const acronyms: Record<string, string> = {
      llms: 'LLMs', rag: 'RAG', rlhf: 'RLHF', ai: 'AI', dx: 'DX',
    };
    return value
      .split('-')
      .map((w) => acronyms[w] || w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  const sectionDefs = useMemo(() => {
    const facet = SECTION_FACET[activeVertical];
    if (!facet) return [];
    const tally = new Map<string, number>();
    for (const item of currentItems) {
      for (const v of facetValues(item, facet)) tally.set(v, (tally.get(v) || 0) + 1);
    }
    return [...tally.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([value, count]) => ({ id: value, name: prettyFacet(value), count }));
  }, [activeVertical, currentItems]);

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
    return [all, ...sectionDefs];
  }, [activeVertical, counts, sectionDefs]);

  // ---- Catalog facet filters (review P0) -----------------------------
  // State is mirrored into the query string (replaceState) so a filtered
  // view is shareable; entry navigation preserves the params (see above).
  const [filters, setFilters] = useState<CatalogFilters>(() => {
    const sp = new URLSearchParams(window.location.search);
    return {
      q: sp.get('q') ?? '',
      maturity: sp.get('maturity') ?? '',
      language: sp.get('lang') ?? '',
      license: sp.get('license') ?? '',
      cost: sp.get('cost') ?? '',
      reviewed: sp.get('reviewed') ?? '',
    };
  });

  const updateFilters = (patch: Partial<CatalogFilters>) => {
    setFilters((prev) => {
      const next = { ...prev, ...patch };
      const sp = new URLSearchParams(window.location.search);
      for (const [key, param] of Object.entries(FILTER_PARAMS)) {
        const value = next[key as keyof CatalogFilters];
        if (value) sp.set(param, value);
        else sp.delete(param);
      }
      const qs = sp.toString();
      window.history.replaceState(
        '',
        '',
        window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash
      );
      return next;
    });
  };

  const clearFilters = () =>
    updateFilters({ q: '', maturity: '', language: '', license: '', cost: '', reviewed: '' });

  // Default ordering (review P1): verdict → freshness → stars, shareable
  // via ?sort= alongside the filter params.
  const [sortMode, setSortMode] = useState<SortMode>(() => {
    const v = new URLSearchParams(window.location.search).get('sort');
    return v === 'newest' || v === 'name' || v === 'stars' ? v : 'recommended';
  });
  const updateSort = (mode: SortMode) => {
    setSortMode(mode);
    const sp = new URLSearchParams(window.location.search);
    if (mode === 'recommended') sp.delete('sort');
    else sp.set('sort', mode);
    const qs = sp.toString();
    window.history.replaceState(
      '',
      '',
      window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash
    );
  };

  const filterOptions = useMemo(() => {
    const uniq = (field: 'maturity' | 'primary_language' | 'license' | 'cost_model') =>
      [...new Set(currentItems.map((i) => i[field]).filter((v): v is string => typeof v === 'string' && v.length > 0))].sort();
    return {
      maturities: uniq('maturity'),
      languages: uniq('primary_language'),
      licenses: uniq('license'),
      costs: uniq('cost_model'),
    };
  }, [currentItems]);

  // One search engine (review P1): FlexSearch over the loaded collection
  // with the same tokenizers as the palette's global index.
  const collectionSearch = useMemo(() => buildCollectionSearch(currentItems), [currentItems]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => addCompareSelection(prev, id, COMPARE_CAP));
  };

  // Selection order = column order in the modal.
  const compareItems = compareIds
    .map((id) => currentItems.find((i) => i.id === id))
    .filter((i): i is EntryItem => Boolean(i));

  // Filter items by the active facet section (real field match) + facet filters
  const filteredItems = useMemo(() => {
    let items = currentItems;
    if (activeSection && activeSection !== 'all') {
      const facet = SECTION_FACET[activeVertical];
      if (facet && sectionDefs.some((sec) => sec.id === activeSection)) {
        items = items.filter((item) => facetValues(item, facet).includes(activeSection));
      }
    }
    const q = filters.q.trim();
    if (q) {
      items = searchItems(collectionSearch, items, q);
    }
    if (filters.maturity) items = items.filter((i) => i.maturity === filters.maturity);
    if (filters.language) items = items.filter((i) => i.primary_language === filters.language);
    if (filters.license) items = items.filter((i) => i.license === filters.license);
    if (filters.cost) items = items.filter((i) => i.cost_model === filters.cost);
    if (filters.reviewed) {
      items = items.filter((item) => {
        const f = freshness(item.last_reviewed);
        if (f.days === null) return false;
        if (filters.reviewed === '30') return f.days <= 30;
        if (filters.reviewed === '90') return f.days > 30 && f.days <= 90;
        return f.days > 90;
      });
    }
    return items;
  }, [currentItems, collectionSearch, activeSection, activeVertical, sectionDefs, filters]);

  const sortedItems = useMemo(() => sortItems(filteredItems, sortMode), [filteredItems, sortMode]);

  const totalCatalogEntries = useMemo(() => {
    return Object.values(counts).reduce((a, b) => a + b, 0);
  }, [counts]);

  // Task entry points (hero): jump straight into a useful, real slice of
  // the catalogue — section facet for vector DBs, honest text queries for
  // the other two (they match title/description/tags like the in-view
  // filter does).
  const handleTask = (id: TaskId) => {
    setActiveVertical('tools');
    setActiveSection(id === 'vector-db' ? 'vector-search' : '');
    clearFilters();
    if (id === 'agent-framework') updateFilters({ q: 'agent' });
    if (id === 'rag-stack') updateFilters({ q: 'rag' });
  };

  return (
    <div className="min-h-screen text-neutral-900 dark:text-neutral-100 font-sans selection:bg-sky-500 selection:text-white">
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Centered chassis layout */}
      <div className="max-w-[1320px] mx-auto min-h-screen bg-white/95 dark:bg-[#0c0d12]/95 border-x border-black/[0.06] dark:border-white/[0.07] flex shadow-xs relative">
        {/* Left Rail Sidebar */}
        <Sidebar
          activeVertical={activeVertical}
          onSelectVertical={(vert) => {
            setActiveVertical(vert);
            setActiveSection('');
            setMobileMenuOpen(false);
            clearFilters();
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
        <main id="main-content" className="flex-1 flex flex-col min-w-0 min-h-screen bg-white dark:bg-[#0c0d12]">
          {/* Skip link lives inside the main landmark so axe's region rule
              passes; it is still the first focusable element in main. */}
          <a
            href="#main-content"
            className="skip-link"
          >
            Skip to content
          </a>
          {/* Route-level page heading (home + collection roots have no other
              h1; entry routes are SSG'd with their own h1). */}
          {!initialRoute && (
            <h1 className="sr-only">
              AI Arsenal — {String(activeVertical).charAt(0).toUpperCase() + String(activeVertical).slice(1)} catalogue
            </h1>
          )}
          {/* Top Header Bar */}
          <Header
            dataAsOf={String((statsData as { generated_at?: string }).generated_at || '')}
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            onOpenExplorePreview={() => {
              const currentList = sortedItems.length > 0 ? sortedItems : currentItems;
              if (currentList.length > 0) setSelectedItem(currentList[0]);
            }}
            onOpenSubmitModal={() => setSubmitModalOpen(true)}
            onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
            viewMode={viewMode}
            onToggleViewMode={setViewMode}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
          />

          {/* Value prop + task entry points (home routes only) */}
          {!initialRoute && <HeroTasks onTask={handleTask} />}

          {/* Top Spotlight Carousel Banner */}
          <SpotlightBanner onSelectItem={(it) => setSelectedItem(it)} allDocs={allLoadedItems} />

          {/* Subtle Divider */}
          <div className="h-px bg-neutral-200 dark:bg-neutral-800 mx-6" />

          {/* Facet filters — review P0: maturity / license / cost / language /
              last-reviewed, with URL-synced state (see CatalogFilters). */}
          <FilterBar
            searchQuery={filters.q}
            onSearchChange={(q) => updateFilters({ q })}
            maturities={filterOptions.maturities}
            selectedMaturity={filters.maturity}
            onSelectMaturity={(maturity) => updateFilters({ maturity })}
            languages={filterOptions.languages}
            selectedLanguage={filters.language}
            onSelectLanguage={(language) => updateFilters({ language })}
            licenses={filterOptions.licenses}
            selectedLicense={filters.license}
            onSelectLicense={(license) => updateFilters({ license })}
            costs={filterOptions.costs}
            selectedCost={filters.cost}
            onSelectCost={(cost) => updateFilters({ cost })}
            selectedReviewed={filters.reviewed}
            onSelectReviewed={(reviewed) => updateFilters({ reviewed })}
            onClearFilters={clearFilters}
            hasActiveFilters={Object.values(filters).some(Boolean)}
            resultCount={sortedItems.length}
            totalCount={currentItems.length}
            sortMode={sortMode}
            onSortChange={updateSort}
          />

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
                    items={sortedItems}
                    vertical={activeVertical}
                    activeSection={activeSection}
                    onSelectItem={(it) => setSelectedItem(it)}
                    activeHoverItem={activeScrollItem}
                    onHoverItemChange={(it) => {
                      if (it) setActiveScrollItem(it);
                    }}
                    compareIds={compareIds}
                    onToggleCompare={toggleCompare}
                  />
                </div>

                {/* Right column: Sticky live auto-preview pane on scroll */}
                <div className="hidden xl:block w-[380px] shrink-0 pr-6 pt-3 sticky top-16 self-start">
                  <SplitPreviewPane
                    item={activeScrollItem || sortedItems[0] || null}
                    onOpenFullModal={(it) => setSelectedItem(it)}
                  />
                </div>
              </div>
            ) : viewMode === 'list' ? (
              <ListView
                items={sortedItems}
                vertical={activeVertical}
                activeSection={activeSection}
                onSelectItem={(it) => setSelectedItem(it)}
                activeHoverItem={activeScrollItem}
                onHoverItemChange={(it) => {
                  if (it) setActiveScrollItem(it);
                }}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            ) : (
              <GridView
                items={sortedItems}
                onSelectItem={(it) => setSelectedItem(it)}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            )}
          </div>
        </main>
      </div>

      {/* Compare tray + side-by-side modal (review: pick 2–4) */}
      <CompareTray
        items={compareItems}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onCompare={() => setCompareModalOpen(true)}
        onClear={() => {
          setCompareIds([]);
          setCompareModalOpen(false);
        }}
      />
      {compareModalOpen && compareItems.length >= 2 && (
        <CompareModal items={compareItems} onClose={() => setCompareModalOpen(false)} />
      )}

      {/* Live Interactive Preview Modal (⌘ E / Row Click) */}
      {selectedItem && (
        <PreviewModal
          item={selectedItem}
          allItems={sortedItems.length > 0 ? sortedItems : currentItems}
          onClose={() => setSelectedItem(null)}
          onSelectItem={(it) => setSelectedItem(it)}
        />
      )}

      {/* Global Cmd+K Search Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        totalEntries={(statsData as { entries?: { total?: number } }).entries?.total ?? totalCatalogEntries}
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
