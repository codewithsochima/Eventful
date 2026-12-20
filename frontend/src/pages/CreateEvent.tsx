
import { useNavigate } from "react-router-dom"
import Breadcrumb from "../components/Breadcrumb"
import EventForm from "../components/EventForm"
import { useAuth } from "../context/AuthContext"
import { createEvent } from "../services/events"
import type { EventFormIntent, EventFormValues } from "../types/creatorEvents"
import type { EventInput } from "../services/events"
import { emptyEventForm } from "../utils/eventForm"
import "../styles/creator.css"

function toEventInput(
  values: EventFormValues,
  intent: EventFormIntent
): EventInput {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category || undefined,
    city: values.city.trim() || undefined,
    state: values.state || undefined,
    startDate: new Date(`${values.startDate}T${values.startTime}`).toISOString(),
    endDate: new Date(`${values.endDate}T${values.endTime}`).toISOString(),
    venue: values.venue.trim(),
    ticketPrice: Number(values.ticketPrice),
    totalTickets: Number(values.totalTickets),
    creatorReminderTimes: values.reminders,
    status: intent === "publish" ? "published" : "draft"
  }
}

export default function CreateEvent() {
  const navigate = useNavigate()
  const { token, user } = useAuth()

  async function handleCreateEvent(
    values: EventFormValues,
    intent: EventFormIntent
  ) {
    if (!token || user?.role !== "creator") {
      throw new Error("Please sign in with a creator account to create an event.")
    }

    const eventData = toEventInput(values, intent)
    await createEvent(eventData, token)
    navigate("/creator/events")
  }

  return (
    <main className="creator-page">
      <div className="container">
        <Breadcrumb
          items={[
            { label: "My events", to: "/creator/events" },
            { label: "Create event" }
          ]}
        />

        <header className="creator-header">
          <div>
            <h1>Create an event</h1>
            <p>Add the details people need to find your event and get tickets.</p>
          </div>
        </header>

        <EventForm
          mode="create"
          initialValues={emptyEventForm}
          onSubmit={handleCreateEvent}
        />
      </div>
    </main>
  )
}
