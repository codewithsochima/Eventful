
export type PaymentStatus = "pending" | "confirmed" | "used"

export type StatusFilter = PaymentStatus | "all"

export type OrdersStatus = "loading" | "error" | "ready"

export interface OrderRecord {
  id: string
  attendeeName: string
  attendeeEmail: string
  eventId: string
  eventName: string
  eventDate: string | null
  ticketId: string
  ticketCode: string
  amountKobo: number
  currency: string
  paymentReference: string | null
  status: PaymentStatus
  purchasedAt: string
  verifiedAt: string | null
}

export interface OrderFiltersState {
  search: string
  eventId: string
  status: StatusFilter
}

export interface EventOption {
  id: string
  name: string
}

export interface OrderSummary {
  totalOrders: number
  ticketsSold: number
  confirmedPayments: number
  pendingPayments: number
}
