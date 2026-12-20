
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { CalendarDays, CreditCard, Ticket, User, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import StatusBadge from "./StatusBadge";
import type { OrderRecord } from "./types";
import {
  formatDate,
  formatDateTime,
  formatNaira,
  STATUS_NOTE,
  TICKET_STATUS_LABEL,
} from "./utils";

interface OrderDetailsProps {
  order: OrderRecord;
  onClose: () => void;
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="co-detail-section">
      <h3 className="co-detail-section__title">
        <Icon size={16} aria-hidden="true" />
        {title}
      </h3>
      <dl className="co-detail-list">{children}</dl>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="co-detail-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function OrderDetails({ order, onClose }: OrderDetailsProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.getClientRects().length > 0);

      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="co-drawer-root">
      <div
        className="co-drawer-overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        className="co-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="co-details-title"
      >
        <header className="co-drawer__head">
          <div className="co-drawer__heading">
            <p className="co-drawer__eyebrow">Order details</p>
            <h2 id="co-details-title" className="co-drawer__title">
              {order.attendeeName}
            </h2>
            <code className="co-code">{order.ticketId}</code>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="co-icon-btn"
            onClick={onClose}
            aria-label="Close order details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="co-drawer__body">
          <div className={`co-banner co-banner--${order.status}`}>
            <StatusBadge status={order.status} />
            <p>{STATUS_NOTE[order.status]}</p>
          </div>

          <Section icon={User} title="Attendee information">
            <Row label="Full name">{order.attendeeName}</Row>
            <Row label="Email address">
              <span className="co-wrap">{order.attendeeEmail}</span>
            </Row>
          </Section>

          <Section icon={CalendarDays} title="Event information">
            <Row label="Event name">{order.eventName}</Row>
            <Row label="Event date">
              {order.eventDate ? (
                formatDate(order.eventDate)
              ) : (
                <span className="co-muted">Not available</span>
              )}
            </Row>
          </Section>

          <Section icon={Ticket} title="Ticket information">
            <Row label="Ticket ID">
              <code className="co-code">{order.ticketId}</code>
            </Row>
            <Row label="Ticket code">
              <code className="co-code">{order.ticketCode}</code>
            </Row>
            <Row label="Ticket amount">
              {formatNaira(order.amountKobo)}
            </Row>
            <Row label="Currency">{order.currency}</Row>
            <Row label="Ticket status">
              {TICKET_STATUS_LABEL[order.status]}
            </Row>
          </Section>

          <Section icon={CreditCard} title="Payment information">
            <Row label="Payment reference">
              {order.paymentReference ? (
                <code className="co-code co-code--wrap">
                  {order.paymentReference}
                </code>
              ) : (
                <span className="co-muted">Not available yet</span>
              )}
            </Row>
            <Row label="Payment status">
              <StatusBadge status={order.status} />
            </Row>
            <Row label="Purchase date">
              {formatDateTime(order.purchasedAt)}
            </Row>
            {order.verifiedAt && (
              <Row label="Verification date">
                {formatDateTime(order.verifiedAt)}
              </Row>
            )}
          </Section>
        </div>

        <footer className="co-drawer__foot">
          <button
            type="button"
            className="co-btn co-btn--secondary"
            onClick={onClose}
          >
            Close
          </button>
        </footer>
      </aside>
    </div>
  );
}
