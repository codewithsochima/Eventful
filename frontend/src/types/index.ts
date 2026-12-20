
export type UserRole = "creator" | "eventee"

export type EventStatus = "draft" | "published" | "cancelled"

export type ReminderTiming = "1_hour" | "1_day" | "1_week"

export type EventCategory =
  | "Music"
  | "Nightlife"
  | "Arts"
  | "Holidays"
  | "Hobbies"
  | "Business"
  | "Food & Drink"
  | "Other"

export interface User {
  id: string
  fullName: string
  email: string
  role: UserRole
}

export interface Event {
  _id: string
  title: string
  description: string
  venue: string
  imageUrl?: string
  category?: EventCategory
  city?: string
  state?: string
  startDate: string
  endDate: string
  ticketPrice: number
  totalTickets: number
  creator: string
  creatorReminderTimes: ReminderTiming[]
  status: EventStatus
  createdAt?: string
  updatedAt?: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
}
