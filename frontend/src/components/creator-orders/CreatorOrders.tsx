
import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CalendarDays,
  RefreshCw,
  RotateCcw,
  SearchX,
  ShoppingBag,
} from "lucide-react";
import OrderDetails from "./OrderDetails";
import OrderFilters from "./OrderFilters";
import OrdersSkeleton from "./OrdersSkeleton";
import OrdersTable from "./OrdersTable";
import StateMessage from "./StateMessage";
import SummaryCards from "./SummaryCards";
import type { OrderRecord, OrdersStatus } from "./types";
import {
  DEFAULT_FILTERS,
  filterOrders,
  getEventOptions,
  getSummary,
} from "./utils";
import "./creatorOrders.css";

interface CreatorOrdersProps {
  status: OrdersStatus;
  orders: OrderRecord[];
  errorMessage?: string;
  onRetry?: () => void;
}

export default function CreatorOrders({
  status,
  orders,
  errorMessage,
  onRetry,
}: CreatorOrdersProps) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const summary = useMemo(() => getSummary(orders), [orders]);
  const events = useMemo(() => getEventOptions(orders), [orders]);

  const filtered = useMemo(
    () => filterOrders(orders, filters),
    [orders, filters],
  );

  const selected =
    status === "ready" && selectedId
      ? (orders.find((order) => order.id === selectedId) ?? null)
      : null;

  const closeDetails = useCallback(() => setSelectedId(null), []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  return (
    <div className="co-root">
      <div className="co-page-head">
        <h1 className="co-page-head__title">Attendees &amp; Orders</h1>
        <p className="co-page-head__sub">
          Manage ticket purchases and view attendee and order information for
          your events.
        </p>
      </div>

      {status === "loading" && <OrdersSkeleton />}

      {status === "error" && (
        <section className="co-card">
          <StateMessage
            role="alert"
            tone="danger"
            icon={AlertTriangle}
            title="We couldn't load your orders"
            text={
              errorMessage ??
              "Something went wrong while retrieving your orders. Check your connection and try again."
            }
            action={
              onRetry ? (
                <button
                  type="button"
                  className="co-btn co-btn--primary"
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

      {status === "ready" && orders.length === 0 && (
        <section className="co-card">
          <StateMessage
            icon={ShoppingBag}
            title="No ticket purchases yet"
            text="When attendees buy tickets for your events, their orders and attendee details will appear here."
            action={
              <Link to="/creator/events" className="co-btn co-btn--primary">
                <CalendarDays size={16} aria-hidden="true" />
                View my events
              </Link>
            }
          />
        </section>
      )}

      {status === "ready" && orders.length > 0 && (
        <div className="co-stack">
          <SummaryCards summary={summary} />

          <section className="co-card" aria-labelledby="co-orders-title">
            <div className="co-card__head">
              <div>
                <h2 id="co-orders-title" className="co-card__title">
                  All orders
                </h2>
                <p className="co-card__sub" aria-live="polite">
                  Showing {filtered.length} of {orders.length}{" "}
                  {orders.length === 1 ? "order" : "orders"}
                </p>
              </div>
            </div>

            <OrderFilters
              filters={filters}
              events={events}
              onChange={setFilters}
              onReset={resetFilters}
            />

            {filtered.length === 0 ? (
              <StateMessage
                compact
                icon={SearchX}
                title="No orders match your search"
                text="Try another attendee name, email, event name, ticket ID or payment reference, or change the event and status filters."
                action={
                  <button
                    type="button"
                    className="co-btn co-btn--secondary"
                    onClick={resetFilters}
                  >
                    <RotateCcw size={16} aria-hidden="true" />
                    Reset filters
                  </button>
                }
              />
            ) : (
              <OrdersTable orders={filtered} onView={setSelectedId} />
            )}
          </section>
        </div>
      )}

      {selected && <OrderDetails order={selected} onClose={closeDetails} />}
    </div>
  );
}
