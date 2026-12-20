
import { useCallback, useEffect, useState } from "react"
import {
  CalendarDays,
  Ticket,
  Users,
  Wallet,
  Plus,
} from "lucide-react"
import { Link } from "react-router-dom"
import CreatorDashboardLayout from "../../components/creator-dashboard/CreatorDashboardLayout"
import QuickActions from "../../components/creator-dashboard/QuickActions"
import RecentActivity from "../../components/creator-dashboard/RecentActivity"
import StatCard from "../../components/creator-dashboard/StatCard"
import UpcomingEvents from "../../components/creator-dashboard/UpcomingEvents"
import type {
  StatSummary,
  UpcomingEvent,
} from "../../components/creator-dashboard/types"
import { useAuth } from "../../context/AuthContext"
import { apiRequest } from "../../services/api"
import { getMyEvents } from "../../services/events"
import type { Event } from "../../types"

interface AnalyticsEvent {
  eventId: string
  ticketsPurchased: number
}

interface AnalyticsResponse {
  success: boolean
  message: string
  overview: {
    totalEvents: number
    totalTicketsPurchased: number
    totalAttendees: number
    totalRevenueNaira: number
    currency: string
  }
  events: AnalyticsEvent[]
}

interface DashboardData {
  stats: StatSummary[]
  events: UpcomingEvent[]
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount)
}

function prepareUpcomingEvents(
  events: Event[],
  analyticsEvents: AnalyticsEvent[]
): UpcomingEvent[] {
  const ticketCounts = new Map(
    analyticsEvents.map((event) => [
      event.eventId,
      event.ticketsPurchased,
    ])
  )

  const now = new Date()

  return events
    .filter(
      (event) =>
        event.status !== "cancelled" &&
        new Date(event.startDate).getTime() >= now.getTime()
    )
    .map((event) => ({
      id: event._id,
      title: event.title,
      category: event.category,
      imageUrl: event.imageUrl,
      startDate: event.startDate,
      endDate: event.endDate,
      venue: event.venue,
      city: event.city,
      state: event.state,
      ticketPrice: event.ticketPrice,
      ticketsSold: ticketCounts.get(event._id) ?? 0,
      totalTickets: event.totalTickets,
      status: event.status,
    }))
    .sort(
      (first, second) =>
        new Date(first.startDate).getTime() -
        new Date(second.startDate).getTime()
    )
}

export default function CreatorDashboardPage() {
  const { user, token } = useAuth()
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [retryCount, setRetryCount] = useState(0)

  const loadDashboard = useCallback(async () => {
    if (!token) {
      setError("Please sign in to view your creator dashboard.")
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const [analytics, myEvents] = await Promise.all([
        apiRequest<AnalyticsResponse>("/analytics/creator", {}, token),
        getMyEvents(token),
      ])

      const stats: StatSummary[] = [
        {
          id: "events",
          label: "Total events",
          value: analytics.overview.totalEvents.toLocaleString("en-NG"),
          icon: CalendarDays,
        },
        {
          id: "tickets",
          label: "Tickets sold",
          value: analytics.overview.totalTicketsPurchased.toLocaleString("en-NG"),
          icon: Ticket,
        },
        {
          id: "attendees",
          label: "Verified attendees",
          value: analytics.overview.totalAttendees.toLocaleString("en-NG"),
          icon: Users,
        },
        {
          id: "revenue",
          label: "Total revenue",
          value: formatCurrency(analytics.overview.totalRevenueNaira),
          icon: Wallet,
        },
      ]

      setDashboard({
        stats,
        events: prepareUpcomingEvents(myEvents.events, analytics.events),
      })
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load your dashboard. Please try again."
      )
    } finally {
      setIsLoading(false)
    }
  }, [token])

  useEffect(() => {
    void loadDashboard()
  }, [loadDashboard, retryCount])

  const creatorName = user?.fullName || "Creator"
  const firstName = creatorName.trim().split(/\s+/)[0] || "Creator"

  return (
    <CreatorDashboardLayout
      pageTitle="Overview"
      activeHref="/creator/dashboard"
    >
      <div className="cd-page-head">
        <div>
          <h1 className="cd-page-head__title">
            Welcome back, {firstName}
          </h1>
          <p className="cd-page-head__sub">
            Here's an overview of your events, ticket sales and attendance.
          </p>
        </div>

        <div className="cd-page-head__actions">
          <Link to="/creator/events" className="cd-btn cd-btn--secondary">
            <CalendarDays size={18} aria-hidden="true" />
            View events
          </Link>

          <Link to="/creator/events/new" className="cd-btn cd-btn--primary">
            <Plus size={18} aria-hidden="true" />
            Create event
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="cd-card" role="status">
          Loading your dashboard...
        </div>
      ) : error ? (
        <div className="cd-card" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="cd-btn cd-btn--primary"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Try again
          </button>
        </div>
      ) : dashboard ? (
        <>
          <div className="cd-stats">
            {dashboard.stats.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </div>

          <div className="cd-grid">
            <div className="cd-grid__main">
              <UpcomingEvents events={dashboard.events} />
            </div>

            <div className="cd-grid__side">
              <QuickActions />
              <RecentActivity items={[]} />
            </div>
          </div>
        </>
      ) : null}
    </CreatorDashboardLayout>
  )
}
