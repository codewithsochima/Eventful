import { RotateCcw, Search, X } from "lucide-react";
import type { TicketFilter } from "./types";
import { FILTER_OPTIONS } from "./utils";

interface TicketFiltersProps {
  filter: TicketFilter;
  query: string;
  counts: Record<TicketFilter, number>;
  onFilterChange: (next: TicketFilter) => void;
  onQueryChange: (next: string) => void;
  onReset: () => void;
}

export default function TicketFilters({
  filter,
  query,
  counts,
  onFilterChange,
  onQueryChange,
  onReset,
}: TicketFiltersProps) {
  const isActive = filter !== "all" || query.trim() !== "";

  return (
    <div className="mt-toolbar">
      <div className="mt-tabs" role="group" aria-label="Ticket categories">
        {FILTER_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`mt-tab ${filter === value ? "mt-tab--active" : ""}`}
            aria-pressed={filter === value}
            onClick={() => onFilterChange(value)}
          >
            {label}
            <span className="mt-tab__count">{counts[value]}</span>
          </button>
        ))}
      </div>

      <div className="mt-toolbar__right">
        <div className="mt-search">
          <label htmlFor="mt-search" className="mt-sr-only">
            Search tickets by event name or venue
          </label>
          <Search size={18} className="mt-search__icon" aria-hidden="true" />
          <input
            id="mt-search"
            type="search"
            className="mt-search__input"
            placeholder="Search by event name or venue"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="mt-search__clear"
              aria-label="Clear search"
              onClick={() => onQueryChange("")}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        {isActive && (
          <button type="button" className="mt-link-btn" onClick={onReset}>
            <RotateCcw size={15} aria-hidden="true" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}