import { useCallback, useMemo, useState } from "react";
import {
  AlertTriangle,
  Compass,
  RefreshCw,
  RotateCcw,
  SearchX,
  Ticket,
} from "lucide-react";
import StateMessage from "./StateMessage";
import TicketCard from "./TicketCard";
import TicketDetails from "./TicketDetails";
import TicketFilters from "./TicketFilters";
import TicketSummaryCards from "./TicketSummaryCards";
import TicketsSkeleton from "./TicketsSkeleton";
import type {
  TicketFilter,
  TicketRecord,
  TicketsViewStatus,
} from "./types";
import {
  filterTickets,
  getCounts,
  getSummary,
  sortTickets,
} from "./utils";
import "./myTickets.css";

interface MyTicketsProps {
  status: TicketsViewStatus;
  tickets: TicketRecord[];
  errorMessage?: string;
  onRetry?: () => void;
}

export default function MyTickets({
  status,
  tickets,
  errorMessage,
  onRetry,
}: MyTicketsProps) {
  const [filter, setFilter] = useState<TicketFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const summary = useMemo(() => getSummary(tickets), [tickets]);
  const counts = useMemo(() => getCounts(tickets), [tickets]);

  const visible = useMemo(
    () => sortTickets(filterTickets(tickets, filter, query)),
    [tickets, filter, query],
  );

  const current = visible.filter((ticket) => ticket.status !== "used");
  const past = visible.filter((ticket) => ticket.status === "used");
  const showHeadings = current.length > 0 && past.length > 0;

  const selected =
    status === "ready" && selectedId
      ? tickets.find((ticket) => ticket.id === selectedId) ?? null
      : null;

  const closeDetails = useCallback(() => setSelectedId(null), []);

  const reset = useCallback(() => {
    setFilter("all");
    setQuery("");
  }, []);

  const renderGroup = (title: string, items: TicketRecord[]) =>
    items.length > 0 && (
      <section className="mt-group" aria-label={title}>
        {showHeadings && <h2 className="mt-group__title">{title}</h2>}

        <div className="mt-list">
          {items.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onView={setSelectedId}
            />
          ))}
        </div>
      </section>
    );

  return (
    <div className="mt-root">
      <div className="mt-page-head">
        <h1 className="mt-page-head__title">My Tickets</h1>

        <p className="mt-page-head__sub">
          View and manage the tickets you’ve purchased for events on Eventful.
        </p>
      </div>

      {status === "loading" && <TicketsSkeleton />}

      {status === "error" && (
        <section className="mt-card">
          <StateMessage
            role="alert"
            tone="danger"
            icon={AlertTriangle}
            title="We couldn’t load your tickets"
            text={
              errorMessage ??
              "Something went wrong while retrieving your tickets. Check your connection and try again."
            }
            action={
              onRetry ? (
                <button
                  type="button"
                  className="mt-btn mt-btn--primary"
                  onClick={onRetry}
                >
                  <RefreshCw size={16} aria-hidden="true" />
                  Try again
                </button>
              ) : undefined
            }
          />
        </section>
      )}

      {status === "ready" && tickets.length === 0 && (
        <section className="mt-card">
          <StateMessage
            icon={Ticket}
            title="No tickets yet"
            text="When you buy tickets for an event, they’ll show up here with their QR codes and status."
            action={
              <a href="/" className="mt-btn mt-btn--primary">
                <Compass size={16} aria-hidden="true" />
                Discover events
              </a>
            }
          />
        </section>
      )}

      {status === "ready" && tickets.length > 0 && (
        <div className="mt-stack">
          <TicketSummaryCards summary={summary} />

          <TicketFilters
            filter={filter}
            query={query}
            counts={counts}
            onFilterChange={setFilter}
            onQueryChange={setQuery}
            onReset={reset}
          />

          <p className="mt-results" aria-live="polite">
            Showing {visible.length} of {tickets.length}{" "}
            {tickets.length === 1 ? "ticket" : "tickets"}
          </p>

          {visible.length === 0 ? (
            <section className="mt-card">
              <StateMessage
                compact
                icon={SearchX}
                title="No tickets match your search"
                text="Try a different event name or venue, or switch to another ticket category."
                action={
                  <button
                    type="button"
                    className="mt-btn mt-btn--secondary"
                    onClick={reset}
                  >
                    <RotateCcw size={16} aria-hidden="true" />
                    Reset search and filters
                  </button>
                }
              />
            </section>
          ) : (
            <div className="mt-groups">
              {renderGroup("Upcoming events", current)}
              {renderGroup("Past events", past)}
            </div>
          )}
        </div>
      )}

      {selected && (
        <TicketDetails ticket={selected} onClose={closeDetails} />
      )}
    </div>
  );
}