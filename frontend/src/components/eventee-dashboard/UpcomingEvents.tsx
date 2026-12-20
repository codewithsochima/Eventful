
import { Link } from "react-router-dom";
import { CalendarX, MapPin, Clock, Compass } from "lucide-react";
import type { BookedEvent, TicketStatus } from "../../types/eventeeDashboard";
import EventImage from "./EventImage";
import { formatEventDate, formatEventTime } from "./formatters";

const STATUS_LABEL: Record<TicketStatus, string> = {
  confirmed: "Confirmed",
  pending: "Payment pending",
  used: "Used",
};

function BookedEventCard({ event }: { event: BookedEvent }) {
  const location = [event.venue, event.city, event.state]
    .filter((part) => part?.trim())
    .join(", ");

  return (
    <article className="ed-card ed-event">
      <Link
        to={`/events/${event.id}`}
        className="ed-event__media"
        aria-label={`View ${event.title}`}
      >
        <EventImage src={event.imageUrl} alt="" />
        <span className={`ed-badge ed-badge--${event.ticketStatus}`}>
          {STATUS_LABEL[event.ticketStatus]}
        </span>
      </Link>

      <div className="ed-event__body">
        <h3 className="ed-event__title">{event.title}</h3>

        <p className="ed-meta">
          <Clock size={15} aria-hidden="true" />
          {formatEventDate(event.startsAt)}, {formatEventTime(event.startsAt)}
        </p>

        <p className="ed-meta">
          <MapPin size={15} aria-hidden="true" />
          <span>{location || "Location unavailable"}</span>
        </p>

        <div className="ed-event__footer">
          <span className="ed-muted">
            {event.ticketCount} {event.ticketCount === 1 ? "ticket" : "tickets"}
          </span>

          <Link
            to="/eventee/tickets"
            className="ed-btn ed-btn--outline ed-btn--sm"
          >
            View Ticket
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function UpcomingEvents({
  events,
}: {
  events: BookedEvent[];
}) {
  return (
    <section className="ed-section" aria-labelledby="ed-upcoming">
      <div className="ed-section__head">
        <h2 id="ed-upcoming">Upcoming events</h2>

        {events.length > 0 && (
          <Link to="/eventee/tickets" className="ed-link">
            View all tickets
          </Link>
        )}
      </div>

      {events.length === 0 ? (
        <div className="ed-card ed-empty">
          <span className="ed-empty__icon">
            <CalendarX size={28} aria-hidden="true" />
          </span>
          <h3>No upcoming events yet</h3>
          <p>When you book tickets, your next events will show up here.</p>
          <Link to="/" className="ed-btn ed-btn--primary">
            <Compass size={18} aria-hidden="true" />
            Discover Events
          </Link>
        </div>
      ) : (
        <div className="ed-grid ed-grid--2">
          {events.map((event) => (
            <BookedEventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}
