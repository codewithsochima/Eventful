import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { Clock, UserCheck, X } from "lucide-react";
import EventThumb from "./EventThumb";
import StatusBadge from "./StatusBadge";
import type { TicketRecord } from "./types";
import {
  formatDate,
  formatDateTime,
  formatEventDate,
  formatNaira,
  STATUS_LABEL,
} from "./utils";

interface TicketDetailsProps {
  ticket: TicketRecord;
  onClose: () => void;
}

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-detail-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function TicketDetails({ ticket, onClose }: TicketDetailsProps) {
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
      ).filter(
        (element) =>
          element.getAttribute("aria-hidden") !== "true" &&
          element.getAttribute("aria-disabled") !== "true",
      );

      if (items.length === 0) return;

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

  const bannerText =
    ticket.status === "confirmed"
      ? "Your payment has been confirmed. Your ticket is valid for entry."
      : ticket.status === "pending"
        ? "Payment has not been confirmed yet. This ticket is not valid for entry."
        : ticket.usedAt
          ? `This ticket was used on ${formatDateTime(ticket.usedAt)} and can't be used again.`
          : "This ticket has already been used and can't be used again.";

  return createPortal(
    <div className="mt-drawer-root">
      <div
        className="mt-drawer-overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        className="mt-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mt-details-title"
      >
        <header className="mt-drawer__head">
          <div className="mt-drawer__heading">
            <p className="mt-drawer__eyebrow">Ticket details</p>

            <h2 id="mt-details-title" className="mt-drawer__title">
              {ticket.eventTitle}
            </h2>

            <StatusBadge status={ticket.status} />
          </div>

          <button
            ref={closeRef}
            type="button"
            className="mt-icon-btn"
            onClick={onClose}
            aria-label="Close ticket details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="mt-drawer__body">
          <div className="mt-drawer__banner">
            {ticket.imageUrl ? (
              <img
                src={ticket.imageUrl}
                alt={ticket.eventTitle}
                className="mt-drawer__event-image"
              />
            ) : (
              <EventThumb category={ticket.category} iconSize={40} />
            )}
          </div>

          <p className={`mt-notice mt-notice--${ticket.status}`}>
            {bannerText}
          </p>

          {ticket.status === "confirmed" && (
            <section className="mt-qr-panel" aria-label="Ticket QR code">
              {ticket.qrCode ? (
                <img
                  src={ticket.qrCode}
                  alt={`Scannable ticket QR code for ${ticket.eventTitle}`}
                  className="mt-qr mt-qr--lg"
                />
              ) : (
                <div className="mt-qr-panel mt-qr-panel--empty">
                  <h3>QR code unavailable</h3>
                  <p>
                    Your payment is confirmed, but the QR code could not be
                    loaded. Please contact the event organiser for assistance.
                  </p>
                </div>
              )}

              <code className="mt-code mt-code--lg">
                {ticket.ticketCode}
              </code>

              {ticket.qrCode && (
                <p className="mt-qr-panel__hint">
                  Present this QR code at the event entrance for verification.
                </p>
              )}
            </section>
          )}

          {ticket.status === "pending" && (
            <section className="mt-qr-panel mt-qr-panel--empty">
              <span className="mt-qr-panel__icon mt-qr-panel__icon--pending">
                <Clock size={26} aria-hidden="true" />
              </span>

              <h3>QR code not available yet</h3>

              <p>
                Your QR code becomes available after your payment is confirmed.
              </p>
            </section>
          )}

          {ticket.status === "used" && (
            <section className="mt-qr-panel mt-qr-panel--empty">
              <span className="mt-qr-panel__icon">
                <UserCheck size={26} aria-hidden="true" />
              </span>

              <h3>Ticket already used</h3>

              <p>
                This ticket has been scanned at the event and can no longer be
                used for entry.
              </p>
            </section>
          )}

          <dl className="mt-detail-list">
            <Row label="Event">{ticket.eventTitle}</Row>

            <Row label="Date and time">
              {formatEventDate(ticket.eventDate)} · {ticket.eventTime}
            </Row>

            <Row label="Venue">{ticket.venue}</Row>

            <Row label="Location">
              {[ticket.city, ticket.state].filter(Boolean).join(", ") ||
                "Not specified"}
            </Row>

            <Row label="Ticket code">
              <code className="mt-code mt-code--wrap">
                {ticket.ticketCode}
              </code>
            </Row>

            <Row label="Purchase date">
              {formatDate(ticket.purchasedAt)}
            </Row>

            <Row label="Ticket price">
              {formatNaira(ticket.price)}
            </Row>

            <Row label="Ticket status">
              {STATUS_LABEL[ticket.status]}
            </Row>

            {ticket.status === "used" && ticket.usedAt && (
              <Row label="Used on">
                {formatDateTime(ticket.usedAt)}
              </Row>
            )}
          </dl>
        </div>

        <footer className="mt-drawer__foot">
          <button
            type="button"
            className="mt-btn mt-btn--secondary"
            onClick={onClose}
          >
            Close
          </button>
        </footer>
      </aside>
    </div>,
    document.body,
  );
}