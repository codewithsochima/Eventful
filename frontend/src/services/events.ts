
import { apiRequest } from "./api"
import type { Event, EventCategory, EventStatus, ReminderTiming } from "../types"

interface EventsResponse {
  success: boolean
  message: string
  events: Event[]
  count?: number
  cached?: boolean
}

interface EventResponse {
  success: boolean
  message: string
  event: Event
}

export interface EventInput {
  title: string
  description: string
  category?: EventCategory | ""
  city?: string
  state?: string
  imageUrl?: string
  startDate: string
  endDate: string
  venue: string
  ticketPrice: number
  totalTickets: number
  creatorReminderTimes: ReminderTiming[]
  status: Exclude<EventStatus, "cancelled">
}

export function getPublishedEvents() {
  return apiRequest<EventsResponse>("/events")
}

export function getMyEvents(token: string) {
  return apiRequest<EventsResponse>("/events/my", {}, token)
}

export function getEventById(id: string) {
  return apiRequest<EventResponse>(`/events/${id}`)
}

export function createEvent(data: EventInput, token: string) {
  return apiRequest<EventResponse>(
    "/events",
    {
      method: "POST",
      body: JSON.stringify(data)
    },
    token
  )
}

export function updateEvent(id: string, data: EventInput, token: string) {
  return apiRequest<EventResponse>(
    `/events/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data)
    },
    token
  )
}

export function cancelEvent(id: string, token: string) {
  return apiRequest<EventResponse>(
    `/events/${id}/cancel`,
    {
      method: "PATCH"
    },
    token
  )
}
