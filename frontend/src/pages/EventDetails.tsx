
import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import {
  ArrowLeft,
  CalendarDays,
  CalendarX,
  Check,
  CircleAlert,
  ExternalLink,
  MapPin,
  Share
} from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { getEventById } from "../services/events"
import { apiRequest } from "../services/api"
import type { Event } from "../types"
import { getErrorMessage } from "../utils/errors"
import {
  discoverPath,
  formatEventDateTime,
  formatEventSchedule,
  formatPrice,
  getMapUrl
} from "../utils/events"
import "../styles/event-card.css"
import "../styles/event-details.css"

type LoadState =
  | { status: "loading" }
  | { status: "ready"; event: Event }
  | { status: "unavailable" }
  | { status: "error"; message: string }

interface InitializePaymentResponse {
  success: boolean
  message: string
  authorizationUrl: string
  accessCode: string
  reference: string
}

const UNAVAILABLE_MESSAGES = ["Event not found", "Invalid event ID"]

export default function EventDetails() {
  const { id } = useParams()
  return <EventDetailsContent key={id} id={id} />
}

function EventDetailsContent({ id }: { id?: string }) {
  const { user, token } = useAuth()
  const location = useLocation()
  const [state, setState] = useState<LoadState>(
    id ? { status: "loading" } : { status: "unavailable" }
  )
  const [attempt, setAttempt] = useState(0)
  const [copied, setCopied] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState("")
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    if (!id) return

    let cancelled = false

    getEventById(id)
      .then((response) => {
        if (!cancelled) setState({ status: "ready", event: response.event })
      })
      .catch((caught) => {
        if (cancelled) return

        const message = caught instanceof Error ? caught.message : ""
        setState(
          UNAVAILABLE_MESSAGES.includes(message)
            ? { status: "unavailable" }
            : {
                status: "error",
                message: getErrorMessage(caught, "Unable to load this event")
              }
        )
      })

    return () => {
      cancelled = true
    }
  }, [id, attempt])

  const title = state.status === "ready" ? state.event.title : ""

  useEffect(() => {
    if (!title) return

    const previous = document.title
    document.title = `${title} | Eventful`

    return () => {
      document.title = previous
    }
  }, [title])

  function retry() {
    setState({ status: "loading" })
    setAttempt((value) => value + 1)
  }

  async function handleShare() {
    const link = `${window.location.origin}${location.pathname}`

    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      window.prompt("Copy this event link", link)
    }
  }

  async function handleCheckout(eventId: string) {
    if (!token || checkoutLoading) return

    setCheckoutLoading(true)
    setCheckoutError("")

    try {
      const response = await apiRequest<InitializePaymentResponse>(
        `/tickets/initialize/${eventId}`,
        { method: "POST" },
        token
      )

      if (!response.authorizationUrl) {
        throw new Error("Paystack did not provide a checkout link.")
      }

      window.location.assign(response.authorizationUrl)
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, "Unable to start ticket checkout. Please try again.")
      )
      setCheckoutLoading(false)
    }
  }

  if (state.status === "loading") {
    return (
      <main className="event-page" aria-busy="true">
        <div className="container">
          <div className="event-skeleton">
            <div className="event-skeleton-cover" />
            <div className="event-skeleton-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (state.status === "unavailable" || state.status === "error") {
    const unavailable = state.status === "unavailable"

    return (
      <main className="event-page">
        <div className="container">
          <div className="event-message" role={unavailable ? undefined : "alert"}>
            <span className="event-message-icon">
              {unavailable ? <CalendarX size={28} /> : <CircleAlert size={28} />}
            </span>
            <h1>{unavailable ? "This event isn’t available" : "We couldn’t load this event"}</h1>
            <p>
              {unavailable
                ? "It may have ended, been cancelled, or the link may be incorrect."
                : state.message}
            </p>
            <div className="event-message-actions">
              {!unavailable && (
                <button type="button" className="btn btn-primary" onClick={retry}>
                  Try again
                </button>
              )}
              <Link to="/#events" className={unavailable ? "btn btn-primary" : "btn btn-outline"}>
                Browse events
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const { event } = state
  const schedule = formatEventSchedule(event.startDate, event.endDate)
  const place = [event.city, event.state].filter(Boolean).join(", ")
  const price = formatPrice(event.ticketPrice)
  const eventPath = `/events/${event._id}`
  const showImage = Boolean(event.imageUrl && !imageFailed)

  function renderTicketAction() {
    if (!user) {
      return (
        <>
          <Link
            to="/login"
            state={{ from: eventPath }}
            className="btn btn-primary btn-block"
          >
            Log in to get tickets
          </Link>
          <p className="ticket-note">
            New to Eventful?{" "}
            <Link to="/register" state={{ from: eventPath }}>
              Create an account
            </Link>
          </p>
        </>
      )
    }

    if (user.role === "creator") {
      return (
        <>
          <button type="button" className="btn btn-primary btn-block" disabled>
            Get tickets
          </button>
          <p className="ticket-note">Tickets can only be bought with an eventee account.</p>
        </>
      )
    }

    return (
      <>
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => void handleCheckout(event._id)}
          disabled={checkoutLoading}
        >
          {checkoutLoading ? "Connecting to Paystack..." : "Get tickets"}
        </button>

        {checkoutError && (
          <p className="ticket-note ticket-note-info" role="alert">
            {checkoutError}
          </p>
        )}
      </>
    )
  }

  return (
    <main className="event-page">
      <div className="container">
        <div className="event-toolbar">
          <Link to="/#events" className="event-back">
            <ArrowLeft size={18} aria-hidden="true" />
            All events
          </Link>

          <button type="button" className="btn btn-outline event-share" onClick={handleShare}>
            {copied ? <Check size={18} /> : <Share size={18} />}
            {copied ? "Link copied" : "Share"}
          </button>
          <span className="sr-only" role="status">
            {copied ? "Event link copied" : ""}
          </span>
        </div>

        <div className="event-cover">
          {showImage ? (
            <img
              src={event.imageUrl}
              alt={event.title}
              className="event-cover-image"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div
              className="event-card-placeholder event-cover-placeholder"
              data-category={event.category ?? "none"}
            >
              <span>{event.category ?? "Event"}</span>
            </div>
          )}
        </div>

        <div className="event-layout">
          <article className="event-content">
            {event.category && (
              <Link to={discoverPath({ category: event.category })} className="event-chip">
                {event.category}
              </Link>
            )}

            <h1 className="event-title">{event.title}</h1>
            <p className="event-summary">
              {formatEventDateTime(event.startDate)} • {event.venue}
            </p>

            <section className="event-section">
              <h2>Date and time</h2>
              <div className="event-fact">
                <CalendarDays size={22} aria-hidden="true" />
                <div>
                  {schedule.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </section>

            <section className="event-section">
              <h2>Location</h2>
              <div className="event-fact">
                <MapPin size={22} aria-hidden="true" />
                <div>
                  <p>{event.venue}</p>
                  {place && <p className="event-fact-muted">{place}</p>}
                  <a
                    href={getMapUrl(event)}
                    className="event-map-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on map
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>

            <section className="event-section">
              <h2>About this event</h2>
              <p className="event-description">{event.description}</p>
            </section>
          </article>

          <aside className="ticket-panel" aria-label="Tickets">
            <p className="ticket-label">Ticket price</p>
            <p className="ticket-price">{price}</p>
            {renderTicketAction()}
            <p className="ticket-footnote">Payments are processed securely by Paystack.</p>
          </aside>
        </div>
      </div>
    </main>
  )
}
