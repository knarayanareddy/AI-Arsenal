import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronDown, Check, SlidersHorizontal } from 'lucide-react';
import { SortMode, SORT_OPTIONS } from '../lib/sort';
import { useFocusTrap } from '../hooks/useFocusTrap';

/**
 * Chip-based facet toolbar (end-to-end review P1: "six native <select>s in
 * two uneven rows — use a chip/popover filter bar with active-filter pills
 * and result count"). Search text, facet semantics and URL plumbing are
 * unchanged; only the presentation moves from <select> to chip + popover.
 *
 * Mobile (review P1: "filters → bottom sheet"): facet chips collapse
 * behind a Filters button that opens a scrollable bottom sheet; Sort and
 * the result count stay visible without opening anything. Touch targets
 * are ≥36px (h-9) under `md`.
 */
interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  maturities: string[];
  selectedMaturity: string;
  onSelectMaturity: (m: string) => void;
  languages: string[];
  selectedLanguage: string;
  onSelectLanguage: (lang: string) => void;
  licenses: string[];
  selectedLicense: string;
  onSelectLicense: (license: string) => void;
  costs: string[];
  selectedCost: string;
  onSelectCost: (cost: string) => void;
  selectedReviewed: string;
  onSelectReviewed: (bucket: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  resultCount: number;
  totalCount: number;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
}

/**
 * Under 768px the facet chips collapse behind a Filters bottom sheet.
 * jsdom (unit tests) has no matchMedia → falls back to the desktop
 * layout, so exactly one Sort chip and one count label ever render.
 */
function useMobileLayout(): boolean {
  const [mobile, setMobile] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(max-width: 767px)').matches
  );
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return mobile;
}

const REVIEWED_OPTIONS: { value: string; label: string }[] = [
  { value: '30', label: 'Verified ≤30d' },
  { value: '90', label: 'Verified 31–90d' },
  { value: 'stale', label: 'Not verified >90d' },
];

interface ChipOption {
  value: string;
  label: string;
}

function DropdownChip({
  chipLabel,
  ariaLabel,
  options,
  value,
  onChange,
  formatOption,
  allowClear = true,
  displayValue,
}: {
  chipLabel: string;
  ariaLabel: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  formatOption: (v: string) => string;
  /** Filters can be cleared from the menu; the sort control cannot. */
  allowClear?: boolean;
  /** Chip text when a value is set (defaults to formatOption). */
  displayValue?: (v: string) => string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const active = Boolean(value) && allowClear;
  const currentLabel = value ? (displayValue ? displayValue(value) : formatOption(value)) : null;
  const chipOptions: ChipOption[] = [
    ...(allowClear ? [{ value: '', label: `Any ${chipLabel.toLowerCase()}` }] : []),
    ...options.map((o) => ({ value: o, label: formatOption(o) })),
  ];

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        title={ariaLabel}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`h-9 md:h-8 px-3 md:px-2.5 rounded-full border text-caption font-mono flex items-center gap-1.5 tap transition-colors ${
          active
            ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-950 dark:border-white font-semibold'
            : 'bg-field border-line text-ink hover:border-line-strong'
        }`}
      >
        <span className="truncate max-w-[180px]">
          {active || (value && !allowClear) ? currentLabel : chipLabel}
        </span>
        <ChevronDown className={`size-3 shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 top-full mt-1 z-30 min-w-[200px] max-h-[280px] overflow-y-auto rounded-control border border-line bg-surface shadow-lg py-1"
        >
          {chipOptions.map((opt) => {
            const selected = opt.value === value;
            return (
              <button
                key={opt.value || '__any'}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 md:py-1.5 text-caption font-mono text-ink hover:bg-field flex items-center justify-between gap-2 tap"
              >
                <span className="truncate">{opt.label}</span>
                {selected && <Check className="size-3.5 shrink-0 text-sky-700 dark:text-sky-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  maturities,
  selectedMaturity,
  onSelectMaturity,
  languages,
  selectedLanguage,
  onSelectLanguage,
  licenses,
  selectedLicense,
  onSelectLicense,
  costs,
  selectedCost,
  onSelectCost,
  selectedReviewed,
  onSelectReviewed,
  onClearFilters,
  hasActiveFilters,
  resultCount,
  totalCount,
  sortMode,
  onSortChange,
}) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const mobile = useMobileLayout();
  const sheetRef = useRef<HTMLDivElement>(null);
  useFocusTrap(sheetRef, sheetOpen);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen]);

  const pills: { key: string; label: string; onClear: () => void }[] = [];
  if (selectedMaturity)
    pills.push({ key: 'maturity', label: `Maturity: ${selectedMaturity}`, onClear: () => onSelectMaturity('') });
  if (selectedLicense)
    pills.push({ key: 'license', label: `License: ${selectedLicense}`, onClear: () => onSelectLicense('') });
  if (selectedCost)
    pills.push({ key: 'cost', label: `Cost: ${selectedCost}`, onClear: () => onSelectCost('') });
  if (selectedLanguage)
    pills.push({ key: 'language', label: `Lang: ${selectedLanguage}`, onClear: () => onSelectLanguage('') });
  if (selectedReviewed) {
    const rev = REVIEWED_OPTIONS.find((o) => o.value === selectedReviewed);
    pills.push({ key: 'reviewed', label: rev ? rev.label : `Verified: ${selectedReviewed}`, onClear: () => onSelectReviewed('') });
  }

  const facetChips = (
    <>
      {maturities.length > 1 && (
        <DropdownChip
          chipLabel="Maturity"
          ariaLabel="Filter by maturity"
          options={maturities}
          value={selectedMaturity}
          onChange={onSelectMaturity}
          formatOption={(v) => `Maturity: ${v}`}
        />
      )}

      {licenses.length > 1 && (
        <DropdownChip
          chipLabel="License"
          ariaLabel="Filter by license"
          options={licenses}
          value={selectedLicense}
          onChange={onSelectLicense}
          formatOption={(v) => `License: ${v}`}
        />
      )}

      {costs.length > 1 && (
        <DropdownChip
          chipLabel="Cost"
          ariaLabel="Filter by cost model"
          options={costs}
          value={selectedCost}
          onChange={onSelectCost}
          formatOption={(v) => `Cost: ${v}`}
        />
      )}

      {languages.length > 1 && (
        <DropdownChip
          chipLabel="Language"
          ariaLabel="Filter by language"
          options={languages}
          value={selectedLanguage}
          onChange={onSelectLanguage}
          formatOption={(v) => `Lang: ${v}`}
        />
      )}

      <DropdownChip
        chipLabel="Last verified"
        ariaLabel="Filter by last verified"
        options={REVIEWED_OPTIONS.map((o) => o.value)}
        value={selectedReviewed}
        onChange={onSelectReviewed}
        formatOption={(v) => REVIEWED_OPTIONS.find((o) => o.value === v)?.label ?? v}
      />
    </>
  );

  const sortChip = (
    <DropdownChip
      chipLabel="Sort"
      ariaLabel="Sort entries"
      options={SORT_OPTIONS.map((o) => o.value)}
      value={sortMode}
      onChange={(v) => onSortChange(v as SortMode)}
      formatOption={(v) => SORT_OPTIONS.find((o) => o.value === v)?.label ?? v}
      displayValue={(v) => `Sort: ${SORT_OPTIONS.find((o) => o.value === v)?.label ?? v}`}
      allowClear={false}
    />
  );

  const resetButton = hasActiveFilters ? (
    <button
      onClick={onClearFilters}
      className="h-9 md:h-8 px-2.5 rounded-full text-ink-3 hover:text-ink text-micro font-mono flex items-center gap-1 tap hover:bg-field border border-transparent hover:border-line"
    >
      <X className="size-3" />
      Reset filters
    </button>
  ) : null;

  const countLabel = (
    <span
      aria-live="polite"
      className="text-caption font-mono text-muted dark:text-neutral-400 tabular-nums ml-auto"
    >
      {resultCount} of {totalCount} shown
    </span>
  );

  return (
    <div className="px-4 sm:px-8 py-3 bg-surface/50 border-b border-line flex flex-col gap-2 text-caption">
      {/* Search — full width on mobile, bounded on desktop */}
      <div className="relative w-full sm:max-w-xs">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter in this view..."
          aria-label="Filter entries in this view"
          className="w-full h-9 md:h-8 pl-3 pr-8 rounded-control bg-field border border-line focus:border-line-strong text-ink placeholder:text-ink-3 font-sans text-caption outline-none tap"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            aria-label="Clear filter text"
            className="absolute right-2 top-1.5 md:top-1 text-ink-3 hover:text-ink p-1.5"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>

      {/* Desktop facet row */}
      {!mobile && (
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="h-4 w-px bg-line"></div>
          {facetChips}
          {sortChip}
          {countLabel}
          {resetButton}
        </div>
      )}

      {/* Mobile row: Filters (sheet) + Sort + count — no crowded chip wrap */}
      {mobile && (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={sheetOpen}
          className="h-9 px-3 rounded-full border bg-field border-line text-ink font-mono text-caption flex items-center gap-1.5 tap"
        >
          <SlidersHorizontal className="size-3.5" />
          Filters
          {pills.length > 0 && (
            <span className="ml-0.5 min-w-4 h-4 px-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-[11px] font-bold flex items-center justify-center">
              {pills.length}
            </span>
          )}
        </button>
        {sortChip}
        {countLabel}
      </div>
      )}

      {/* Mobile bottom sheet — the facet chips, stacked */}
      {mobile && sheetOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 flex items-end"
          onClick={() => setSheetOpen(false)}
        >
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[75vh] overflow-y-auto bg-surface border-t border-line rounded-t-card p-4 pb-6 animate-fade-in"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-headline font-semibold text-ink">Filters</span>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close filters"
                className="p-2.5 -m-1 rounded-control text-ink-3 hover:text-ink tap"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col items-start gap-2.5">{facetChips}</div>

            <div className="flex flex-wrap items-center gap-2.5 mt-4 pt-3 border-t border-line">
              {resetButton}
              {countLabel}
            </div>
          </div>
        </div>
      )}

      {/* Active-filter pills — one tap to remove each */}
      {pills.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Active filters">
          {pills.map((p) => (
            <span
              key={p.key}
              className="inline-flex items-center gap-1 h-7 pl-2.5 pr-1.5 rounded-full bg-field border border-line text-micro font-mono text-ink"
            >
              {p.label}
              <button
                onClick={p.onClear}
                aria-label={`Clear ${p.key} filter`}
                className="rounded-full p-1 hover:bg-neutral-200 dark:hover:bg-neutral-700 tap"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
