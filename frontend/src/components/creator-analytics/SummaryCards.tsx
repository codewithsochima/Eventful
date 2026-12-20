
import { CalendarDays, Ticket, UserCheck, Wallet } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { AnalyticsOverview } from "./types"
import { formatNaira, formatNumber } from "./utils"

interface SummaryCardsProps {
  summary: AnalyticsOverview
}

interface Card {
  id: string
  label: string
  value: string
  hint: string
  icon: LucideIcon
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const cards: Card[] = [
    {
      id: "events",
      label: "Total events",
      value: formatNumber(summary.totalEvents),
      hint: "Including drafts and cancelled events",
      icon: CalendarDays,
    },
    {
      id: "tickets",
      label: "Tickets sold",
      value: formatNumber(summary.totalTicketsPurchased),
      hint: "Confirmed and used tickets",
      icon: Ticket,
    },
    {
      id: "verified",
      label: "Verified attendees",
      value: formatNumber(summary.totalAttendees),
      hint: "Attendees checked in successfully",
      icon: UserCheck,
    },
    {
      id: "revenue",
      label: "Total revenue",
      value: formatNaira(summary.totalRevenueNaira),
      hint: "Revenue from confirmed ticket purchases",
      icon: Wallet,
    },
  ]

  return (
    <div className="ca-stats">
      {cards.map(({ id, label, value, hint, icon: Icon }) => (
        <article key={id} className="ca-card ca-stat">
          <div className="ca-stat__top">
            <span className="ca-stat__label">{label}</span>
            <span className="ca-stat__icon">
              <Icon size={18} aria-hidden="true" />
            </span>
          </div>
          <p className="ca-stat__value">{value}</p>
          <p className="ca-stat__hint">{hint}</p>
        </article>
      ))}
    </div>
  )
}
