
import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  Ban,
  CalendarDays,
  CircleAlert,
  Eye,
  MapPin,
  Pencil,
  Plus,
  Search,
  Ticket,
  X
} from "lucide-react"
import Breadcrumb from "../components/Breadcrumb"
import CancelEventModal from "../components/CancelEventModal"
import StatusBadge from "../components/StatusBadge"
import { useAuth } from "../context/AuthContext"
import type { Event, EventStatus } from "../types"
import { cancelEvent, getMyEvents } from "../services/events"
import { formatEventDateTime, formatPrice, normalize } from "../utils/events"
import "../styles/forms.css"
import "../styles/event-card.css"
import "../styles/creator.css"

type StatusFilter = "all" | EventStatus

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
  { value: "cancelled", label: "Cancelled" }
]

function getPlace(event: Event) {
  return [event.city, event.state].filter(Boolean).join(", ")
}

function EventThumb({ event }: { event: Event }) {
  return (
    <div
      className="event-card-placeholder event-thumb"
      data-category={event.category ?? "none"}
      aria-hidden="true"
    />
  )
}

function EventActions({
  event,
  onCancel
}: {
  event: Event
  onCancel: (event: Event) => void
}) {
  const cancelled = event.status === "cancelled"

  return (
    <div className="row-actions">
      <Link to={`/events/${event._id}`} className="action-btn">
        <Eye size={16} aria-hidden="true" />
        View
      </Link>
      <Link to={`/creator/events/${event._id}/edit`} className="action-btn">
        <Pencil size={16} aria-hidden="true" />
        Edit
      </Link>
      <button
        type="button"
        className="action-btn action-btn-danger"
        disabled={cancelled}
        onClick={() => onCancel(event)}
        aria-label={`Cancel ${event.title}`}
      >
        <Ban size={16} aria-hidden="true" />
        Cancel
      </button>
    </div>
  )
}

export default function CreatorEvents() {
  const { token } = useAuth()

  const [events, setEvents] = useState<Event[]>([])
  const [filter, setFilter] = useState<StatusFilter>("all")
  const [query, setQuery] = useState("")
  const [cancelTarget, setCancelTarget] = useState<Event | null>(null)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)

  const loadEvents = useCallback(async () => {
    if (!token) {
      setError("Please sign in to view your events.")
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await getMyEvents(token)
      setEvents(response.events)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading your events."
      )
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    void loadEvents()
  }, [loadEvents])

  const counts: Record<StatusFilter, number> = {
    all: events.length,
    published: events.filter((event) => event.status === "published").length,
    draft: events.filter((event) => event.status === "draft").length,
    cancelled: events.filter((event) => event.status === "cancelled").length
  }

  const term = normalize(query)

  const visibleEvents = events.filter(
    (event) =>
      (filter === "all" || event.status === filter) &&
      (!term ||
        normalize(
          `${event.title} ${event.venue} ${event.city ?? ""} ${event.state ?? ""}`
        ).includes(term))
  )

  function clearFilters() {
    setFilter("all")
    setQuery("")
  }

  async function handleCancel() {
    if (!cancelTarget || !token || cancelling) return

    setCancelling(true)
    setNotice("")

    try {
      const response = await cancelEvent(cancelTarget._id, token)

      setEvents((currentEvents) =>
        currentEvents.map((event) =>
          event._id === response.event._id ? response.event : event
        )
      )

      setNotice(response.message)
      setCancelTarget(null)
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong while cancelling the event."
      )
    } finally {
      setCancelling(false)
    }
  }

  return (
    <main className="creator-page">
      <div className="container">
        <Breadcrumb items={[{ label: "My events" }]} />

        <header className="creator-header">
          <div>
            <h1>My events</h1>
            <p>Create, edit and manage the events you host on Eventful.</p>
          </div>
          <Link to="/creator/events/new" className="btn btn-primary">
            <Plus size={18} aria-hidden="true" />
            Create event
          </Link>
        </header>

        {notice && (
          <div className="alert alert-info creator-notice" role="status">
            <span>{notice}</span>
            <button
              type="button"
              className="creator-notice-close"
              onClick={() => setNotice("")}
              aria-label="Dismiss message"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {loading && (
          <div
            className="events-skeleton"
            aria-busy="true"
            aria-label="Loading your events"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <div className="events-skeleton-row" key={index}>
                <span className="events-skeleton-thumb" />
                <span className="events-skeleton-lines">
                  <span />
                  <span />
                </span>
                <span className="events-skeleton-pill" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="creator-message" role="alert">
            <span className="creator-message-icon creator-message-icon-error">
              <CircleAlert size={28} />
            </span>
            <h2>We couldn’t load your events</h2>
            <p>{error}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => void loadEvents()}
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && events.length === 0 && (
          <div className="creator-message">
            <span className="creator-message-icon">
              <CalendarDays size={28} />
            </span>
            <h2>You haven’t created any events yet</h2>
            <p>Set up your first event in a few steps and start selling tickets.</p>
            <ol className="empty-steps">
              <li>Add the event details</li>
              <li>Set the date and location</li>
              <li>Choose your ticket price</li>
            </ol>
            <Link to="/creator/events/new" className="btn btn-primary">
              <Plus size={18} aria-hidden="true" />
              Create your first event
            </Link>
          </div>
        )}

        {!loading && !error && events.length > 0 && (
          <>
            <div className="events-toolbar">
              <div className="events-tabs" role="group" aria-label="Filter by status">
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={
                      filter === option.value
                        ? "events-tab is-active"
                        : "events-tab"
                    }
                    aria-pressed={filter === option.value}
                    onClick={() => setFilter(option.value)}
                  >
                    {option.label}
                    <span className="events-tab-count">
                      {counts[option.value]}
                    </span>
                  </button>
                ))}
              </div>

              <label className="events-search">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search your events"
                  aria-label="Search your events"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
            </div>

            {visibleEvents.length === 0 ? (
              <div className="creator-message creator-message-compact">
                <h2>No events match</h2>
                <p>Try a different status or search term.</p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <div className="events-table-wrap">
                  <table className="events-table">
                    <thead>
                      <tr>
                        <th scope="col">Event</th>
                        <th scope="col">Date</th>
                        <th scope="col">Venue</th>
                        <th scope="col">Price</th>
                        <th scope="col">Status</th>
                        <th scope="col">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleEvents.map((event) => (
                        <tr key={event._id}>
                          <td>
                            <div className="event-cell">
                              <EventThumb event={event} />
                              <div>
                                <Link
                                  to={`/creator/events/${event._id}/edit`}
                                  className="event-cell-title"
                                >
                                  {event.title}
                                </Link>
                                <p className="event-cell-meta">
                                  {event.category ?? "No category"}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td>{formatEventDateTime(event.startDate)}</td>
                          <td>
                            {event.venue}
                            {getPlace(event) && (
                              <span className="cell-muted">
                                {getPlace(event)}
                              </span>
                            )}
                          </td>
                          <td>{formatPrice(event.ticketPrice)}</td>
                          <td>
                            <StatusBadge status={event.status} />
                          </td>
                          <td>
                            <EventActions
                              event={event}
                              onCancel={setCancelTarget}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <ul className="events-cards">
                  {visibleEvents.map((event) => (
                    <li key={event._id} className="events-card">
                      <div className="events-card-top">
                        <EventThumb event={event} />
                        <div className="events-card-heading">
                          <Link
                            to={`/creator/events/${event._id}/edit`}
                            className="event-cell-title"
                          >
                            {event.title}
                          </Link>
                          <p className="event-cell-meta">
                            {event.category ?? "No category"}
                          </p>
                        </div>
                        <StatusBadge status={event.status} />
                      </div>

                      <ul className="events-card-details">
                        <li>
                          <CalendarDays size={16} aria-hidden="true" />
                          {formatEventDateTime(event.startDate)}
                        </li>
                        <li>
                          <MapPin size={16} aria-hidden="true" />
                          {[event.venue, getPlace(event)]
                            .filter(Boolean)
                            .join(" • ")}
                        </li>
                        <li>
                          <Ticket size={16} aria-hidden="true" />
                          {formatPrice(event.ticketPrice)}
                        </li>
                      </ul>

                      <EventActions
                        event={event}
                        onCancel={setCancelTarget}
                      />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>

      <CancelEventModal
        event={cancelTarget}
        onKeep={() => setCancelTarget(null)}
        onConfirm={handleCancel}
        isLoading={cancelling}
      />

      {cancelling && (
        <span className="sr-only" role="status">
          Cancelling event...
        </span>
      )}
    </main>
  )
}
