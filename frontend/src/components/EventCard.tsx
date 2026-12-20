import { useState } from "react"
import { Link } from "react-router-dom"
import { Check, Share } from "lucide-react"
import { formatEventDateTime, formatPrice } from "../utils/events"
import type { Event } from "../types"
import "../styles/event-card.css"

interface EventCardProps {
  event: Event
  imageUrl?: string
}

export default function EventCard({ event, imageUrl }: EventCardProps) {
  const [copied, setCopied] = useState(false)
  const eventPath = `/events/${event._id}`

  async function handleShare() {
    const link = `${window.location.origin}${eventPath}`

    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt("Copy this event link", link)
    }
  }

  return (
    <article className="event-card">
      <div className="event-card-media">
        <Link
          to={eventPath}
          className="event-card-media-link"
          tabIndex={-1}
          aria-hidden="true"
        >
          {imageUrl ? (
            <img src={imageUrl} alt="" loading="lazy" />
          ) : (
            <div
              className="event-card-placeholder"
              data-category={event.category ?? "none"}
            >
              <span>{event.category ?? "Event"}</span>
            </div>
          )}
        </Link>

        <button
          type="button"
          className="event-card-share"
          onClick={handleShare}
          aria-label={`Copy link to ${event.title}`}
        >
          {copied ? <Check size={18} /> : <Share size={18} />}
        </button>

        {copied && <span className="event-card-toast">Link copied</span>}
        <span className="sr-only" role="status">
          {copied ? "Link copied" : ""}
        </span>
      </div>

      <div className="event-card-body">
        <h3 className="event-card-title">
          <Link to={eventPath}>{event.title}</Link>
        </h3>
        <p className="event-card-date">{formatEventDateTime(event.startDate)}</p>
        <p className="event-card-venue">{event.venue}</p>
        <p className="event-card-price">{formatPrice(event.ticketPrice)}</p>
      </div>
    </article>
  )
}
