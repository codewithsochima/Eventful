import type { Event } from "../types"
import type { EventFormValues } from "../types/creatorEvents"

export const emptyEventForm: EventFormValues = {
  title: "",
  description: "",
  category: "",
  startDate: "",
  startTime: "",
  endDate: "",
  endTime: "",
  venue: "",
  city: "",
  state: "",
  ticketPrice: "",
  totalTickets: "",
  reminders: []
}

function pad(value: number) {
  return String(value).padStart(2, "0")
}

function toDateInput(isoDate: string) {
  const date = new Date(isoDate)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function toTimeInput(isoDate: string) {
  const date = new Date(isoDate)
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function eventToFormValues(event: Event): EventFormValues {
  return {
    title: event.title,
    description: event.description,
    category: event.category ?? "",
    startDate: toDateInput(event.startDate),
    startTime: toTimeInput(event.startDate),
    endDate: toDateInput(event.endDate),
    endTime: toTimeInput(event.endDate),
    venue: event.venue,
    city: event.city ?? "",
    state: event.state ?? "",
    ticketPrice: String(event.ticketPrice),
    totalTickets: String(event.totalTickets),
    reminders: [...event.creatorReminderTimes]
  }
}