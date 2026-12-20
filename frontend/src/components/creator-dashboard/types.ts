
import type { LucideIcon } from "lucide-react"

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export interface StatSummary {
  id: string
  label: string
  value: string
  icon: LucideIcon
}

export type EventCategory =
  | "Music"
  | "Nightlife"
  | "Arts"
  | "Holidays"
  | "Hobbies"
  | "Business"
  | "Food & Drink"
  | "Other"

export type EventStatus = "draft" | "published" | "cancelled"

export interface UpcomingEvent {
  id: string
  title: string
  category?: EventCategory
  imageUrl?: string
  startDate: string
  endDate: string
  venue: string
  city?: string
  state?: string
  ticketPrice: number
  ticketsSold: number
  totalTickets: number
  status: EventStatus
}

export type ActivityType =
  | "order"
  | "published"
  | "booking"
  | "updated"
  | "milestone"

export interface ActivityItem {
  id: string
  type: ActivityType
  message: string
  detail: string
  time: string
}
