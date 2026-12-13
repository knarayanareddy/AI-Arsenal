import React from 'react';
import { X } from 'lucide-react';

/**
 * Facet filter toolbar above the list (review P0: maturity, license,
 * cost-model, language and last-reviewed filters with URL-synced state —
 * state and URL plumbing live in App.tsx).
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
}

const REVIEWED_OPTIONS: { value: string; label: string }[] = [
  { value: '30', label: 'Verified ≤30d' },
  { value: '90', label: 'Verified 31–90d' },
  { value: 'stale', label: 'Not verified >90d' },
];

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
}) => {
  const selectClass =
    'h-8 px-2.5 rounded-control bg-field border border-line text-ink text-caption font-mono outline-none tap hover:border-line-strong cursor-pointer';

  return (
    <div className="px-4 sm:px-8 py-3 bg-surface/50 border-b border-line flex flex-wrap items-center gap-2.5 text-caption">
      {/* Filter within the current vertical/section */}
      <div className="relative min-w-[200px] flex-1 max-w-xs">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter in this view..."
          aria-label="Filter entries in this view"
          className="w-full h-8 pl-3 pr-8 rounded-control bg-field border border-line focus:border-line-strong text-ink placeholder:text-ink-3 font-sans text-caption outline-none tap"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            aria-label="Clear filter text"
            className="absolute right-2 top-2 text-ink-3 hover:text-ink"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>

      <div className="h-4 w-px bg-line hidden sm:block"></div>

      {maturities.length > 1 && (
        <select
          value={selectedMaturity}
          onChange={(e) => onSelectMaturity(e.target.value)}
          aria-label="Filter by maturity"
          className={selectClass}
        >
          <option value="">All maturities</option>
          {maturities.map((m) => (
            <option key={m} value={m}>
              Maturity: {m}
            </option>
          ))}
        </select>
      )}

      {licenses.length > 1 && (
        <select
          value={selectedLicense}
          onChange={(e) => onSelectLicense(e.target.value)}
          aria-label="Filter by license"
          className={selectClass}
        >
          <option value="">All licenses</option>
          {licenses.map((l) => (
            <option key={l} value={l}>
              License: {l}
            </option>
          ))}
        </select>
      )}

      {costs.length > 1 && (
        <select
          value={selectedCost}
          onChange={(e) => onSelectCost(e.target.value)}
          aria-label="Filter by cost model"
          className={selectClass}
        >
          <option value="">All cost models</option>
          {costs.map((c) => (
            <option key={c} value={c}>
              Cost: {c}
            </option>
          ))}
        </select>
      )}

      {languages.length > 1 && (
        <select
          value={selectedLanguage}
          onChange={(e) => onSelectLanguage(e.target.value)}
          aria-label="Filter by language"
          className={selectClass}
        >
          <option value="">All languages</option>
          {languages.map((l) => (
            <option key={l} value={l}>
              Lang: {l}
            </option>
          ))}
        </select>
      )}

      <select
        value={selectedReviewed}
        onChange={(e) => onSelectReviewed(e.target.value)}
        aria-label="Filter by last verified"
        className={selectClass}
      >
        <option value="">Any last-verified date</option>
        {REVIEWED_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="h-8 px-2 rounded-control text-ink-3 hover:text-ink text-micro font-mono flex items-center gap-1 tap hover:bg-field"
        >
          <X className="size-3" />
          Reset filters
        </button>
      )}
    </div>
  );
};
