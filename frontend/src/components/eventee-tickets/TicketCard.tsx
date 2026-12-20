import {
  CalendarDays,
  Clock,
  Eye,
  MapPin,
  UserCheck,
} from "lucide-react";
import EventThumb from "./EventThumb";
import StatusBadge from "./StatusBadge";
import type { TicketRecord } from "./types";
import { formatDate, formatEventDate, formatNaira } from "./utils";

interface TicketCardProps {
  ticket: TicketRecord;
  onView: (ticketId: string) => void;
}

export default function TicketCard({ ticket, onView }: TicketCardProps) {
  const isConfirmed = ticket.status === "confirmed";
  const location = [ticket.city, ticket.state].filter(Boolean).join(", ");

  return (
    <article className={`mt-card mt-ticket mt-ticket--${ticket.status}`}>
      <div className="mt-ticket__media">
        {ticket.imageUrl ? (
          <img
            src={ticket.imageUrl}
            alt={ticket.eventTitle}
            className="mt-ticket__media-image"
          />
        ) : (
          <EventThumb category={ticket.category} />
        )}
      </div>

      <div className="mt-ticket__main">
        <StatusBadge status={ticket.status} />

        <h3 className="mt-ticket__title">{ticket.eventTitle}</h3>

        <ul className="mt-ticket__meta">
          <li>
            <CalendarDays size={16} aria-hidden="true" />
            <span>
              {formatEventDate(ticket.eventDate)} · {ticket.eventTime}
            </span>
          </li>

          <li>
            <MapPin size={16} aria-hidden="true" />
            <span>
              {ticket.venue}
              {location && (
                <span className="mt-ticket__location">{location}</span>
              )}
            </span>
          </li>
        </ul>

        <p className="mt-ticket__purchased">
          Purchased {formatDate(ticket.purchasedAt)}
        </p>
      </div>

      <div className="mt-ticket__stub">
        <dl className="mt-ticket__facts">
          <div>
            <dt>Ticket code</dt>
            <dd>
              <code className="mt-code">{ticket.ticketCode}</code>
            </dd>
          </div>

          <div>
            <dt>Price</dt>
            <dd className="mt-ticket__price">
              {formatNaira(ticket.price)}
            </dd>
          </div>
        </dl>

        {ticket.status === "pending" && (
          <p className="mt-ticket__note mt-ticket__note--pending">
            <Clock size={15} aria-hidden="true" />
            Awaiting payment. Not valid for entry.
          </p>
        )}

        {ticket.status === "used" && ticket.usedAt && (
          <p className="mt-ticket__note">
            <UserCheck size={15} aria-hidden="true" />
            Used on {formatDate(ticket.usedAt)}
          </p>
        )}

        <button
          type="button"
          className={`mt-btn ${
            isConfirmed ? "mt-btn--primary" : "mt-btn--secondary"
          } mt-ticket__action`}
          onClick={() => onView(ticket.id)}
          aria-label={`${
            isConfirmed
              ? "View ticket details and QR code"
              : ticket.status === "used"
                ? "View used ticket details"
                : "View pending ticket details"
          } for ${ticket.eventTitle}`}
        >
          <Eye size={16} aria-hidden="true" />
          {isConfirmed ? "View ticket" : "View details"}
        </button>
      </div>
    </article>
  );
}