import React from 'react';
import { 
  Plus, 
  Search, 
  Layers, 
  List, 
  LayoutGrid, 
  PanelRight, 
  Sun, 
  Moon, 
  Menu
} from 'lucide-react';

interface HeaderProps {
  dataAsOf: string;
  onOpenCommandPalette: () => void;
  onOpenExplorePreview: () => void;
  onOpenSubmitModal: () => void;
  onToggleMobileMenu: () => void;
  viewMode: 'list' | 'split' | 'grid';
  onToggleViewMode: (mode: 'list' | 'split' | 'grid') => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Responsive header (review P1: "crowded header" on mobile + touch
 * targets). Under `lg` the keyboard-only Explore pill and its divider
 * disappear and the ⌘-hint kbd labels hide under `sm`; every control
 * keeps a ≥40px touch box on small screens. Design tokens only —
 * `border-line` / `bg-surface` replace ad-hoc translucent whites.
 */
export const Header: React.FC<HeaderProps> = ({
  dataAsOf,
  onOpenCommandPalette,
  onOpenExplorePreview,
  onOpenSubmitModal,
  onToggleMobileMenu,
  viewMode,
  onToggleViewMode,
  isDark,
  onToggleTheme,
}) => {
  return (
    <header className="h-14 px-3 sm:px-6 border-b border-line flex items-center justify-between sticky top-0 z-20 bg-surface/75 backdrop-blur-xl">
      {/* Left controls */}
      <div className="flex items-center gap-2">
        {/* Mobile menu trigger — 40px touch target */}
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden size-10 sm:size-8 rounded-lg border border-line text-muted dark:text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 flex items-center justify-center tap"
          aria-label="Toggle menu"
        >
          <Menu className="size-4" />
        </button>

        {/* Plus / Submit button */}
        <button
          onClick={onOpenSubmitModal}
          title="Submit an AI tool, paper, or architecture"
          aria-label="Submit an AI resource"
          className="size-10 sm:size-8 rounded-full glass-pill hover:bg-neutral-100/60 dark:hover:bg-white/[0.08] text-ink-2 dark:text-neutral-200 flex items-center justify-center transition-all tap"
        >
          <Plus className="size-4 text-muted dark:text-neutral-300" />
        </button>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Search ⌘ K — icon-only under sm (no keyboard on phones) */}
        <button
          onClick={onOpenCommandPalette}
          title="Search the arsenal"
          className="h-10 sm:h-8 px-3 rounded-full glass-pill hover:bg-neutral-100/60 dark:hover:bg-white/[0.08] text-muted dark:text-neutral-300 text-[13px] font-medium flex items-center justify-center sm:justify-start gap-2 transition-all group tap"
        >
          <Search className="size-4 sm:size-3.5 text-dim group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
          {/* Name must contain the visible text (axe label-content-name-
              mismatch): sr-only label for icon-only mobile + the ⌘ K hint
              contributes on desktop. */}
          <span className="sr-only">Search the arsenal</span>
          <kbd className="hidden sm:inline font-mono text-[13px] text-dim dark:text-neutral-500">⌘ K</kbd>
        </button>

        {/* Explore ⌘ E — desktop only (keyboard-driven) */}
        <button
          onClick={onOpenExplorePreview}
          title="Open interactive preview modal for tools"
          aria-label="⌘ E — open interactive preview"
          className="hidden lg:flex h-8 px-3 rounded-full glass-pill hover:bg-neutral-100/60 dark:hover:bg-white/[0.08] text-muted dark:text-neutral-300 text-[13px] font-medium items-center gap-2 transition-all group"
        >
          <Layers className="size-3.5 text-sky-500 transition-colors" />
          <kbd className="font-mono text-[13px] text-dim dark:text-neutral-500">⌘ E</kbd>
        </button>

        {/* Divider — desktop only */}
        <div className="hidden lg:block h-4 w-px bg-line mx-0.5"></div>

        {/* View Mode Toggle: List vs Split vs Grid */}
        <div className="flex items-center gap-0.5 glass-pill p-0.5 rounded-lg">
          <button
            onClick={() => onToggleViewMode('list')}
            title="List view (hover preview)"
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
            className={`p-2 sm:p-1.5 rounded-md transition-all tap ${
              viewMode === 'list'
                ? 'text-neutral-900 dark:text-white bg-white/90 dark:bg-white/[0.12] shadow-2xs font-semibold'
                : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            <List className="size-4" />
          </button>
          <button
            onClick={() => onToggleViewMode('split')}
            title="Auto-preview on scroll (live split pane)"
            aria-label="Split view with auto-preview"
            aria-pressed={viewMode === 'split'}
            className={`p-2 sm:p-1.5 rounded-md transition-all flex items-center gap-1 tap ${
              viewMode === 'split'
                ? 'text-sky-800 dark:text-sky-400 bg-white/90 dark:bg-white/[0.12] shadow-2xs font-semibold'
                : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            <PanelRight className="size-4" />
          </button>
          <button
            onClick={() => onToggleViewMode('grid')}
            title="Grid view"
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
            className={`p-2 sm:p-1.5 rounded-md transition-all tap ${
              viewMode === 'grid'
                ? 'text-neutral-900 dark:text-white bg-white/90 dark:bg-white/[0.12] shadow-2xs font-semibold'
                : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            <LayoutGrid className="size-4" />
          </button>
        </div>

        {/* Data freshness stamp (review finding: surface last data refresh) */}
        {dataAsOf ? (
          <span
            className="hidden lg:inline text-[13px] text-dim dark:text-neutral-500 font-mono"
            title={`Generated at ${dataAsOf} — data/stats.json`}
          >
            data as of{' '}
            {Number.isNaN(Date.parse(dataAsOf))
              ? dataAsOf.slice(0, 10)
              : new Date(dataAsOf).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  timeZone: 'UTC',
                })}
          </span>
        ) : null}

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          title="Toggle light / dark theme"
          aria-label="Toggle light / dark theme"
          className="p-2.5 sm:p-1.5 rounded-lg text-dim hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors ml-0.5 tap"
        >
          {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
      </div>
    </header>
  );
};
