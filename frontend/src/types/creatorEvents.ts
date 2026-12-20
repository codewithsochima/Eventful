import type { EventCategory, ReminderTiming } from "./index"

export interface EventFormValues {
  title: string
  description: string
  category: EventCategory | ""
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  venue: string
  city: string
  state: string
  ticketPrice: string
  totalTickets: string
  reminders: ReminderTiming[]
}

export type EventFormIntent = "draft" | "publish" | "update"