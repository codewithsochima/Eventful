import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Ban, X } from "lucide-react"
import Breadcrumb from "../components/Breadcrumb"
import CancelEventModal from "../components/CancelEventModal"
import EventForm from "../components/EventForm"
import PreviewNotice from "../components/PreviewNotice"
import StatusBadge from "../components/StatusBadge"
import { previewEvents } from "../preview/creatorPreviewData"
import type { Event } from "../types"
import { eventToFormValues } from "../utils/eventForm"
import "../styles/creator.css"

export default function EditEvent() {
  const { id } = useParams()
  const event = previewEvents.find((item) => item._id === id)

  if (!event) {
    return (
      <main className="creator-page">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "My events", to: "/creator/events" },
              { label: "Edit event" }
            ]}
          />
          <div className="creator-message">
            <h2>Event not found</h2>
            <p>We couldn’t find the event you’re trying to edit.</p>
            <Link to="/creator/events" className="btn btn-primary">
              Back to my events
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return <EditEventContent key={event._id} event={event} />
}

function EditEventContent({ event }: { event: Event }) {
  const [cancelTarget, setCancelTarget] = useState<Event | null>(null)
  const [notice, setNotice] = useState("")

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
            <p>
              Update the details for <strong>{event.title}</strong>.
            </p>
            <div className="creator-header-status">
              <StatusBadge status={event.status} />
            </div>
          </div>

          {event.status !== "cancelled" && (
            <button
              type="button"
              className="btn btn-outline btn-danger-outline"
              onClick={() => setCancelTarget(event)}
            >
              <Ban size={18} aria-hidden="true" />
              Cancel event
            </button>
          )}
        </header>

        <PreviewNotice>
          Sample event details are shown to preview the layout. Nothing on this page is saved.
        </PreviewNotice>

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

        <EventForm
          mode="edit"
          initialValues={eventToFormValues(event)}
          status={event.status}
        />
      </div>

      <CancelEventModal
        event={cancelTarget}
        onKeep={() => setCancelTarget(null)}
        onConfirm={() => {
          setNotice(
            "Preview only: this event wasn’t cancelled because cancellation isn’t connected yet."
          )
          setCancelTarget(null)
        }}
      />
    </main>
  )
}
