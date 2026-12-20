import Breadcrumb from "../components/Breadcrumb"
import EventForm from "../components/EventForm"
import { emptyEventForm } from "../utils/eventForm"
import "../styles/creator.css"

export default function CreateEvent() {
  return (
    <main className="creator-page">
      <div className="container">
        <Breadcrumb items={[{ label: "My events", to: "/creator/events" }, { label: "Create event" }]} />

        <header className="creator-header">
          <div>
            <h1>Create an event</h1>
            <p>Add the details people need to find your event and get tickets.</p>
          </div>
        </header>

        <EventForm mode="create" initialValues={emptyEventForm} />
      </div>
    </main>
  )
}