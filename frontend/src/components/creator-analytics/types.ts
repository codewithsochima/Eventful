
import type { LucideIcon } from "lucide-react"

export type EventStatus = "draft" | "published" | "cancelled"

export type PaymentStatus = "pending" | "confirmed" | "used"

export interface AnalyticsOverview {
  totalEvents: number
  totalTicketsPurchased: number
  totalAttendees: number
  totalRevenueNaira: number
  currency: "NGN"
}

export interface AnalyticsEvent {
  eventId: string
  title: string
  status: EventStatus
  startDate: string
  ticketPrice: number
  totalTickets: number
  ticketsPurchased: number
  attendeesVerified: number
  revenueNaira: number
}

export interface PaymentEventee {
  fullName: string
  email: string
}

export interface PaymentDetail {
  ticketId: string
  event: string
  eventee: PaymentEventee
  amountKobo: number
  amountNaira: number
  currency: string
  paymentReference?: string
  paymentStatus: PaymentStatus
  purchasedAt: string
  verifiedAt?: string
}

export interface AnalyticsResponse {
  success: boolean
  message: string
  overview: AnalyticsOverview
  events: AnalyticsEvent[]
  paymentDetails: PaymentDetail[]
}

export interface StatSummary {
  id: string
  label: string
  value: string
  icon: LucideIcon
}
