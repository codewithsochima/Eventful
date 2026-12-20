
import { useRef, useState } from "react"
import type { ChangeEvent, FormEvent, ReactNode } from "react"
import { Link } from "react-router-dom"
import {
  BellRing,
  CalendarClock,
  ClipboardList,
  Info,
  MapPin,
  Save,
  Send,
  Ticket
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { InputField, SelectField, TextAreaField } from "./CreatorFormFields"
import StatusBadge from "./StatusBadge"
import { categories, mainCities, states } from "../constants/discovery"
import type { EventStatus, ReminderTiming } from "../types"
import type { EventFormIntent, EventFormValues } from "../types/creatorEvents"
import "../styles/creator.css"
import "../styles/event-form.css"

interface EventFormProps {
  mode: "create" | "edit"
  initialValues: EventFormValues
  status?: EventStatus
  onSubmit?: (values: EventFormValues, intent: EventFormIntent) => void | Promise<void>
}

type TextFieldName = Exclude<keyof EventFormValues, "reminders">

type FormErrors = Partial<Record<TextFieldName, string>>

const sections: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "basic", label: "Basic information", icon: ClipboardList },
  { id: "datetime", label: "Date and time", icon: CalendarClock },
  { id: "location", label: "Location", icon: MapPin },
  { id: "tickets", label: "Tickets", icon: Ticket },
  { id: "reminders", label: "Reminders", icon: BellRing },
  { id: "publish", label: "Publishing", icon: Send }
]

const reminderOptions: { value: ReminderTiming; title: string; description: string }[] = [
  { value: "1_hour", title: "1 hour before", description: "A last-minute nudge." },
  { value: "1_day", title: "1 day before", description: "Time to finish preparing." },
  { value: "1_week", title: "1 week before", description: "Plenty of time to get ready." }
]

const scheduleFields: TextFieldName[] = ["startDate", "startTime", "endDate", "endTime"]

const categoryOptions = categories.map((category) => ({
  value: category.name,
  label: category.label
}))

const stateOptions = states.map((name) => ({ value: name, label: name }))

function validate(values: EventFormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.title.trim()) errors.title = "Enter an event title"
  if (!values.description.trim()) errors.description = "Describe your event"
  if (!values.startDate) errors.startDate = "Choose a start date"
  if (!values.startTime) errors.startTime = "Choose a start time"
  if (!values.endDate) errors.endDate = "Choose an end date"
  if (!values.endTime) errors.endTime = "Choose an end time"

  if (values.startDate && values.startTime && values.endDate && values.endTime) {
    const start = new Date(`${values.startDate}T${values.startTime}`)
    const end = new Date(`${values.endDate}T${values.endTime}`)

    if (end <= start) errors.endDate = "The event must end after it starts"
  }

  if (!values.venue.trim()) errors.venue = "Enter the venue"

  const price = Number(values.ticketPrice)

  if (values.ticketPrice.trim() === "") {
    errors.ticketPrice = "Enter a ticket price, or 0 for a free event"
  } else if (!Number.isFinite(price) || price < 0) {
    errors.ticketPrice = "The price can’t be negative"
  }

  const quantity = Number(values.totalTickets)

  if (values.totalTickets.trim() === "") {
    errors.totalTickets = "Enter how many tickets are available"
  } else if (!Number.isInteger(quantity) || quantity < 1) {
    errors.totalTickets = "Enter a whole number of at least 1"
  }

  return errors
}

interface FormSectionProps {
  id: string
  icon: LucideIcon
  title: string
  description: string
  children: ReactNode
}

function FormSection({
  id,
  icon: Icon,
  title,
  description,
  children
}: FormSectionProps) {
  return (
    <section
      className="form-card"
      id={`section-${id}`}
      aria-labelledby={`section-${id}-title`}
    >
      <header className="form-card-header">
        <span className="form-card-icon">
          <Icon size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 id={`section-${id}-title`}>{title}</h2>
          <p>{description}</p>
        </div>
      </header>
      {children}
    </section>
  )
}

export default function EventForm({
  mode,
  initialValues,
  status,
  onSubmit
}: EventFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<EventFormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedIntent, setSubmittedIntent] = useState<EventFormIntent | null>(null)
  const [activeIntent, setActiveIntent] = useState<EventFormIntent | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionMessage, setSubmissionMessage] = useState("")
  const [submissionError, setSubmissionError] = useState("")

  function update(field: TextFieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }) as EventFormValues)
    setSubmittedIntent(null)
    setSubmissionMessage("")
    setSubmissionError("")

    setErrors((current) => {
      const next = { ...current }
      delete next[field]

      if (scheduleFields.includes(field)) delete next.endDate

      return next
    })
  }

  function text(field: TextFieldName) {
    return {
      value: values[field],
      error: errors[field],
      onChange: (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
      ) => update(field, event.target.value)
    }
  }

  function toggleReminder(value: ReminderTiming) {
    setValues((current) => ({
      ...current,
      reminders: current.reminders.includes(value)
        ? current.reminders.filter((item) => item !== value)
        : [...current.reminders, value]
    }))

    setSubmittedIntent(null)
    setSubmissionMessage("")
    setSubmissionError("")
  }

  async function submit(intent: EventFormIntent) {
    if (isSubmitting) return

    const nextErrors = validate(values)

    setErrors(nextErrors)
    setSubmissionMessage("")
    setSubmissionError("")

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedIntent(null)

      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus()
      )

      return
    }

    if (!onSubmit) {
      setSubmittedIntent(intent)
      return
    }

    setIsSubmitting(true)
    setActiveIntent(intent)

    try {
      await onSubmit(values, intent)
      setSubmittedIntent(intent)

      const messages: Record<EventFormIntent, string> = {
        draft: "Your event has been saved as a draft.",
        publish: "Your event has been published successfully.",
        update: "Your event has been updated successfully."
      }

      setSubmissionMessage(messages[intent])
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      )
    } finally {
      setIsSubmitting(false)
      setActiveIntent(null)
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  const previewMessages: Record<EventFormIntent, string> = {
    draft: "Preview only: your draft wasn’t saved because saving isn’t connected yet.",
    publish: "Preview only: your event wasn’t published because publishing isn’t connected yet.",
    update: "Preview only: your changes weren’t saved because updating isn’t connected yet."
  }

  return (
    <div className="event-form-layout">
      <nav className="event-form-nav" aria-label="Form sections">
        <ul>
          {sections.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <a href={`#section-${id}`}>
                <Icon size={18} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <form
        className="event-form"
        ref={formRef}
        onSubmit={handleFormSubmit}
        noValidate
      >
        <FormSection
          id="basic"
          icon={ClipboardList}
          title="Basic information"
          description="Give your event a clear name and tell people what to expect."
        >
          <InputField
            label="Event title"
            name="title"
            type="text"
            placeholder="Give your event a clear, memorable name"
            {...text("title")}
          />

          <SelectField
            label="Category"
            name="category"
            optional
            placeholder="Choose a category"
            options={categoryOptions}
            hint="Helps people find your event when browsing by category."
            {...text("category")}
          />

          <TextAreaField
            label="Description"
            name="description"
            rows={8}
            placeholder="Describe the schedule, guests, what to bring and anything attendees should know."
            {...text("description")}
          />
        </FormSection>

        <FormSection
          id="datetime"
          icon={CalendarClock}
          title="Date and time"
          description="Tell attendees when your event starts and ends."
        >
          <div className="form-group">
            <h3>Starts</h3>
            <div className="form-grid">
              <InputField
                label="Start date"
                name="startDate"
                type="date"
                {...text("startDate")}
              />
              <InputField
                label="Start time"
                name="startTime"
                type="time"
                {...text("startTime")}
              />
            </div>
          </div>

          <div className="form-group">
            <h3>Ends</h3>
            <div className="form-grid">
              <InputField
                label="End date"
                name="endDate"
                type="date"
                {...text("endDate")}
              />
              <InputField
                label="End time"
                name="endTime"
                type="time"
                {...text("endTime")}
              />
            </div>
          </div>
        </FormSection>

        <FormSection
          id="location"
          icon={MapPin}
          title="Location"
          description="Where will your event take place?"
        >
          <InputField
            label="Venue"
            name="venue"
            type="text"
            placeholder="Venue name and street, if helpful"
            {...text("venue")}
          />

          <div className="form-grid">
            <InputField
              label="City"
              name="city"
              type="text"
              optional
              list="city-suggestions"
              autoComplete="off"
              placeholder="e.g. Port Harcourt"
              {...text("city")}
            />

            <SelectField
              label="State"
              name="state"
              optional
              placeholder="Choose a state"
              options={stateOptions}
              {...text("state")}
            />
          </div>

          <datalist id="city-suggestions">
            {mainCities.map((city) => (
              <option key={city} value={city} />
            ))}
          </datalist>
        </FormSection>

        <FormSection
          id="tickets"
          icon={Ticket}
          title="Tickets"
          description="Set the price and how many tickets are available."
        >
          <div className="form-grid">
            <InputField
              label="Ticket price"
              name="ticketPrice"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              adornment="₦"
              placeholder="0"
              hint="Enter 0 for a free event."
              {...text("ticketPrice")}
            />

            <InputField
              label="Total tickets"
              name="totalTickets"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              placeholder="e.g. 200"
              hint="The total number of tickets you can sell."
              {...text("totalTickets")}
            />
          </div>

          <p className="form-note">
            <Info size={16} aria-hidden="true" />
            Each event has one ticket price. Paid tickets are processed through Paystack.
          </p>
        </FormSection>

        <FormSection
          id="reminders"
          icon={BellRing}
          title="Reminders"
          description="Choose when you’d like to be reminded about this event."
        >
          <fieldset className="choice-fieldset">
            <legend className="sr-only">Reminder timing</legend>

            <div className="choice-grid">
              {reminderOptions.map((option) => {
                const checked = values.reminders.includes(option.value)

                return (
                  <label
                    key={option.value}
                    className={checked ? "choice is-selected" : "choice"}
                  >
                    <input
                      type="checkbox"
                      name="reminders"
                      value={option.value}
                      checked={checked}
                      onChange={() => toggleReminder(option.value)}
                    />

                    <span className="choice-body">
                      <strong>{option.title}</strong>
                      <small>{option.description}</small>
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        </FormSection>

        <FormSection
          id="publish"
          icon={Send}
          title="Publishing"
          description={
            mode === "create"
              ? "Save your work as a draft, or publish to make the event live."
              : "Choose whether to keep this event as a draft or make it live."
          }
        >
          {mode === "create" ? (
            <ul className="publish-points">
              <li>
                <strong>Draft:</strong> only you can see it. Come back and finish whenever you’re ready.
              </li>
              <li>
                <strong>Published:</strong> it appears on Eventful and people can get tickets.
              </li>
            </ul>
          ) : (
            status && (
              <p className="publish-status">
                Current status: <StatusBadge status={status} />
              </p>
            )
          )}

          {submissionError && (
            <div className="alert alert-error" role="alert">
              <Info size={20} aria-hidden="true" />
              <span>{submissionError}</span>
            </div>
          )}

          {submissionMessage && (
            <div className="alert alert-success" role="status">
              <Info size={20} aria-hidden="true" />
              <span>{submissionMessage}</span>
            </div>
          )}

          {submittedIntent && !onSubmit && (
            <div className="alert alert-info" role="status">
              <Info size={20} aria-hidden="true" />
              <span>{previewMessages[submittedIntent]}</span>
            </div>
          )}

          <div className="form-actions">
            {mode === "create" ? (
              <>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => void submit("draft")}
                  disabled={isSubmitting}
                >
                  <Save size={18} aria-hidden="true" />
                  {activeIntent === "draft" ? "Saving..." : "Save as draft"}
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => void submit("publish")}
                  disabled={isSubmitting}
                >
                  <Send size={18} aria-hidden="true" />
                  {activeIntent === "publish" ? "Publishing..." : "Publish event"}
                </button>

                <Link to="/creator/events" className="form-actions-link">
                  Discard
                </Link>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => void submit("draft")}
                  disabled={isSubmitting}
                >
                  <Save size={18} aria-hidden="true" />
                  {activeIntent === "draft" ? "Saving..." : "Save as draft"}
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => void submit("publish")}
                  disabled={isSubmitting}
                >
                  <Send size={18} aria-hidden="true" />
                  {activeIntent === "publish" ? "Publishing..." : "Publish event"}
                </button>

                <Link to="/creator/events" className="btn btn-outline">
                  Discard changes
                </Link>
              </>
            )}
          </div>
        </FormSection>
      </form>
    </div>
  )
}
