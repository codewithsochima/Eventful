import { ChevronDown, RotateCcw, Search, X } from "lucide-react";
import type { EventOption, OrderFiltersState, StatusFilter } from "./types";
import { countActiveFilters, STATUS_LABEL } from "./utils";

interface OrderFiltersProps {
  filters: OrderFiltersState;
  events: EventOption[];
  onChange: (next: OrderFiltersState) => void;
  onReset: () => void;
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: STATUS_LABEL.pending },
  { value: "confirmed", label: STATUS_LABEL.confirmed },
  { value: "used", label: STATUS_LABEL.used },
];

export default function OrderFilters({
  filters,
  events,
  onChange,
  onReset,
}: OrderFiltersProps) {
  const activeCount = countActiveFilters(filters);
  const trimmedSearch = filters.search.trim();
  const activeEvent = events.find((e) => e.id === filters.eventId);

  return (
    <div className="co-filters">
      <div className="co-toolbar">
        <div className="co-field co-field--search">
          <label htmlFor="co-search" className="co-sr-only">
            Search by attendee name, email or payment reference
          </label>
          <Search size={18} className="co-field__icon" aria-hidden="true" />
          <input
            id="co-search"
            type="search"
            className="co-input co-input--search"
            placeholder="Search name, email or payment reference"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
          />
          {filters.search && (
            <button
              type="button"
              className="co-field__clear"
              aria-label="Clear search"
              onClick={() => onChange({ ...filters, search: "" })}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="co-field">
          <label htmlFor="co-event" className="co-sr-only">
            Filter by event
          </label>
          <select
            id="co-event"
            className="co-input co-input--select"
            value={filters.eventId}
            onChange={(e) => onChange({ ...filters, eventId: e.target.value })}
          >
            <option value="all">All events</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="co-field__caret" aria-hidden="true" />
        </div>

        <div className="co-field">
          <label htmlFor="co-status" className="co-sr-only">
            Filter by payment status
          </label>
          <select
            id="co-status"
            className="co-input co-input--select"
            value={filters.status}
            onChange={(e) =>
              onChange({ ...filters, status: e.target.value as StatusFilter })
            }
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="co-field__caret" aria-hidden="true" />
        </div>

        <button
          type="button"
          className="co-btn co-btn--secondary"
          onClick={onReset}
          disabled={activeCount === 0}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset filters
        </button>
      </div>

      {activeCount > 0 && (
        <div className="co-chips" aria-label="Active filters">
          <span className="co-chips__label">
            {activeCount} {activeCount === 1 ? "filter" : "filters"} active
          </span>
          {trimmedSearch && (
            <span className="co-chip">
              Search: {trimmedSearch}
              <button
                type="button"
                aria-label="Remove search filter"
                onClick={() => onChange({ ...filters, search: "" })}
              >
                <X size={14} aria-hidden="true" />
              </button>
            </span>
          )}
          {filters.eventId !== "all" && (
            <span className="co-chip">
              Event: {activeEvent ? activeEvent.name : "Unknown event"}
              <button
                type="button"
                aria-label="Remove event filter"
                onClick={() => onChange({ ...filters, eventId: "all" })}
              >
                <X size={14} aria-hidden="true" />
              </button>
            </span>
          )}
          {filters.status !== "all" && (
            <span className="co-chip">
              Status: {STATUS_LABEL[filters.status]}
              <button
                type="button"
                aria-label="Remove status filter"
                onClick={() => onChange({ ...filters, status: "all" })}
              >
                <X size={14} aria-hidden="true" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}