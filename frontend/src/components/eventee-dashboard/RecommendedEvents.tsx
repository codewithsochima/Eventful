
import { Link } from "react-router-dom";
import { MapPin, CalendarDays } from "lucide-react";
import type { RecommendedEvent } from "../../types/eventeeDashboard";
import EventImage from "./EventImage";
import { formatEventDate, formatNaira } from "./formatters";

export default function RecommendedEvents({
  events,
}: {
  events: RecommendedEvent[];
}) {
  return (
    <section className="ed-section" aria-labelledby="ed-reco">
      <div className="ed-section__head">
        <h2 id="ed-reco">Recommended for you</h2>
        <Link to="/" className="ed-link">
          Discover more events
        </Link>
      </div>

      <div className="ed-grid ed-grid--4">
        {events.map((event) => {
          const location = [event.city, event.state]
            .filter((part) => part?.trim())
            .join(", ");

          return (
            <article
              key={event.id}
              className="ed-card ed-event ed-event--compact"
            >
              <Link
                to={`/events/${event.id}`}
                className="ed-event__media"
                aria-label={`View ${event.title}`}
              >
                <EventImage src={event.imageUrl} alt="" />
                <span className="ed-badge ed-badge--category">
                  {event.category}
                </span>
              </Link>

              <div className="ed-event__body">
                <h3 className="ed-event__title">{event.title}</h3>

                <p className="ed-meta">
                  <CalendarDays size={15} aria-hidden="true" />
                  {formatEventDate(event.startsAt)}
                </p>

                <p className="ed-meta">
                  <MapPin size={15} aria-hidden="true" />
                  {location || "Location unavailable"}
                </p>

                <div className="ed-event__footer">
                  <span className="ed-price">
                    {event.priceNaira === null
                      ? "Free"
                      : `From ${formatNaira(event.priceNaira)}`}
                  </span>

                  <Link
                    to={`/events/${event.id}`}
                    className="ed-btn ed-btn--outline ed-btn--sm"
                  >
                    View Event
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
