
import { useCallback, useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Ban, CircleAlert } from "lucide-react"
import Breadcrumb from "../components/Breadcrumb"
import CancelEventModal from "../components/CancelEventModal"
import EventForm from "../components/EventForm"
import StatusBadge from "../components/StatusBadge"
import { useAuth } from "../context/AuthContext"
import type { Event } from "../types"
import { cancelEvent, getMyEvents, updateEvent } from "../services/events"
import type { EventInput } from "../services/events"
import type {
  EventFormIntent,
  EventFormValues
} from "../types/creatorEvents"
import { eventToFormValues } from "../utils/eventForm"
import { formatEventDateTime } from "../utils/events"
import "../styles/creator.css"

function toEventInput(
  values: EventFormValues,
  intent: EventFormIntent,
  currentStatus: Event["status"]
): EventInput {
  const status =
    intent === "publish"
      ? "published"
      : intent === "draft"
        ? "draft"
        : currentStatus === "cancelled"
          ? "draft"
          : currentStatus

  return {
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category || undefined,
    city: values.city.trim() || undefined,
    state: values.state || undefined,
    startDate: new Date(
      `${values.startDate}T${values.startTime}`
    ).toISOString(),
    endDate: new Date(
      `${values.endDate}T${values.endTime}`
    ).toISOString(),
    venue: values.venue.trim(),
    ticketPrice: Number(values.ticketPrice),
    totalTickets: Number(values.totalTickets),
    creatorReminderTimes: values.reminders,
    status
  }
}

export default function EditEvent() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { token, user } = useAuth()

  const [event, setEvent] = useState<Event | null>(null)
  const [cancelTarget, setCancelTarget] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [cancelling, setCancelling] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  const loadEvent = useCallback(async () => {
    if (!token || user?.role !== "creator") {
      setError("Please sign in with a creator account to edit this event.")
      setLoading(false)
      return
    }

    if (!id) {
      setError("The event could not be found.")
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await getMyEvents(token)
      const foundEvent = response.events.find((item) => item._id === id)

      if (!foundEvent) {
        setError("This event could not be found in your events.")
        setEvent(null)
        return
      }

      setEvent(foundEvent)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading this event."
      )
    } finally {
      setLoading(false)
    }
  }, [id, token, user?.role])

  useEffect(() => {
    void loadEvent()
  }, [loadEvent])

  async function handleUpdateEvent(
    values: EventFormValues,
    intent: EventFormIntent
  ) {
    if (!token || user?.role !== "creator") {
      throw new Error("Please sign in with a creator account to update this event.")
    }

    if (!event) {
      throw new Error("The event could not be found.")
    }

    setSaving(true)

    try {
      const eventData = toEventInput(values, intent, event.status)
      await updateEvent(event._id, eventData, token)
      navigate("/creator/events")
    } finally {
      setSaving(false)
    }
  }

  async function handleCancel() {
    if (!cancelTarget || !token || cancelling) return

    setCancelling(true)
    setNotice("")

    try {
      const response = await cancelEvent(cancelTarget._id, token)
      setEvent(response.event)
      setNotice(response.message)
      setCancelTarget(null)
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong while cancelling this event."
      )
    } finally {
      setCancelling(false)
    }
  }

  if (loading) {
    return (
      <main className="creator-page">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "My events", to: "/creator/events" },
              { label: "Edit event" }
            ]}
          />
          <div className="creator-message" aria-busy="true">
            <p>Loading event details...</p>
          </div>
        </div>
      </main>
    )
  }

  if (error || !event) {
    return (
      <main className="creator-page">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "My events", to: "/creator/events" },
              { label: "Edit event" }
            ]}
          />

          <div className="creator-message" role="alert">
            <span className="creator-message-icon creator-message-icon-error">
              <CircleAlert size={28} />
            </span>
            <h2>Unable to open this event</h2>
            <p>{error || "The event could not be found."}</p>
            <div className="creator-message-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => void loadEvent()}
              >
                Try again
              </button>
              <Link to="/creator/events" className="btn btn-outline">
                Back to my events
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const isCancelled = event.status === "cancelled"

  return (
    <main className="creator-page">
      <div className="container">
        <Breadcrumb
          items={[
            { label: "My events", to: "/creator/events" },
            { label: "Edit event" }
          ]}
        />

        <header className="creator-header">
          <div>
            <h1>Edit event</h1>
            <p>Update the details of your event.</p>
          </div>

          <StatusBadge status={event.status} />
        </header>

        {notice && (
          <div className="alert alert-info creator-notice" role="status">
            <span>{notice}</span>
          </div>
        )}

        {isCancelled ? (
          <section className="creator-message" aria-labelledby="cancelled-title">
            <span className="creator-message-icon creator-message-icon-error">
              <Ban size={28} />
            </span>
            <h2 id="cancelled-title">This event has been cancelled</h2>
            <p>
              Cancelled events cannot be edited. You can still view the event
              details from your events page.
            </p>
            <div className="creator-message-actions">
              <Link to={`/events/${event._id}`} className="btn btn-primary">
                View event
              </Link>
              <Link to="/creator/events" className="btn btn-outline">
                Back to my events
              </Link>
            </div>
          </section>
        ) : (
          <>
            <div className="creator-event-summary">
              <div>
                <h2>{event.title}</h2>
                <p>Starts {formatEventDateTime(event.startDate)}</p>
              </div>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setCancelTarget(event)}
                disabled={cancelling || saving}
              >
                <Ban size={17} aria-hidden="true" />
                Cancel event
              </button>
            </div>

            <EventForm
              mode="edit"
              initialValues={eventToFormValues(event)}
              status={event.status}
              onSubmit={handleUpdateEvent}
            />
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
