
import { apiRequest } from "./api"
import type { Event } from "../types"

interface EventsResponse {
  success: boolean
  message: string
  events: Event[]
  cached?: boolean
}

export function getPublishedEvents() {
  return apiRequest<EventsResponse>("/events")
}

export function getEventById(id: string) {
  return apiRequest<{ success: boolean; message: string; event: Event }>(
    `/events/${id}`
  )
}
