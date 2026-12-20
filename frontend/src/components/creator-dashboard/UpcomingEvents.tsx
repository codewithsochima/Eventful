import { CalendarX, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import EventThumb from "./EventThumb";
import type { UpcomingEvent } from "./types";

interface UpcomingEventsProps {
  events: UpcomingEvent[];
}

function formatDate(dateString: string) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getStatus(event: UpcomingEvent) {
  if (event.status === "draft") {
    return {
      label: "Draft",
      className: "cd-badge--neutral",
    };
  }

  if (event.ticketsSold >= event.totalTickets && event.totalTickets > 0) {
    return {
      label: "Sold out",
      className: "cd-badge--warning",
    };
  }

  return {
    label: "Published",
    className: "cd-badge--success",
  };
}

export default function UpcomingEvents({ events }: UpcomingEventsProps) {
  return (
    <section className="cd-card" aria-labelledby="upcoming-events-title">
      <div className="cd-card__head">
        <h2 id="upcoming-events-title" className="cd-card__title">
          Upcoming events
        </h2>

        {events.length > 0 && (
          <Link to="/creator/events" className="cd-link">
            View all events
          </Link>
        )}
      </div>

      {events.length === 0 ? (
        <div className="cd-empty">
          <span className="cd-empty__icon">
            <CalendarX size={26} aria-hidden="true" />
          </span>

          <h3 className="cd-empty__title">No upcoming events</h3>

          <p className="cd-empty__text">
            You don't have any upcoming events. Create a new event to start
            selling tickets and reaching attendees. attendees.
          </p>

          <Link to="/creator/events/new" className="cd-btn cd-btn--primary">
            Create event
          </Link>
        </div>
      ) : (
        <ul className="cd-events">
          {events.map((event) => {
            const percentage =
              event.totalTickets > 0
                ? Math.min(
                    100,
                    Math.round((event.ticketsSold / event.totalTickets) * 100),
                  )
                : 0;

            const status = getStatus(event);

            const location = [event.city, event.state]
              .filter(Boolean)
              .join(", ");

            return (
              <li key={event.id} className="cd-event">
                <EventThumb category={event.category} />

                <div className="cd-event__body">
                  <div className="cd-event__title-row">
                    <h3 className="cd-event__title">{event.title}</h3>

                    <span className={`cd-badge ${status.className}`}>
                      {status.label}
                    </span>
                  </div>

                  <p className="cd-event__date-line">
                    {formatDate(event.startDate)}
                  </p>

                  <p className="cd-event__meta">
                    <span>
                      <MapPin size={14} aria-hidden="true" />
                      {event.venue}
                      {location ? `, ${location}` : ""}
                    </span>
                  </p>

                  {event.status === "published" && (
                    <div className="cd-progress">
                      <div
                        className="cd-progress__bar"
                        role="progressbar"
                        aria-valuenow={percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${event.title} tickets sold`}
                      >
                        <span style={{ width: `${percentage}%` }} />
                      </div>

                      <span className="cd-progress__label">
                        {event.ticketsSold.toLocaleString()} /{" "}
                        {event.totalTickets.toLocaleString()} sold
                      </span>
                    </div>
                  )}
                </div>

                <Link
                  to={`/creator/events/${event.id}/edit`}
                  className="cd-btn cd-btn--secondary cd-btn--sm cd-event__action"
                >
                  {event.status === "draft" ? "Edit event" : "Manage event"}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
