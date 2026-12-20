
import { AlertTriangle, BarChart3, Plus, RefreshCw } from "lucide-react"
import { Link } from "react-router-dom"
import AnalyticsSkeleton from "./AnalyticsSkeleton"
import AttendanceChart from "./AttendanceChart"
import BarChartCard from "./BarChartCard"
import EventPerformanceTable from "./EventPerformanceTable"
import PaymentsTable from "./PaymentsTable"
import StateMessage from "./StateMessage"
import SummaryCards from "./SummaryCards"
import type {
  AnalyticsEvent,
  AnalyticsOverview,
  PaymentDetail,
} from "./types"
import { formatNaira, formatNumber } from "./utils"
import "./creatorAnalytics.css"

type AnalyticsStatus = "loading" | "ready" | "error"

interface CreatorAnalyticsProps {
  status: AnalyticsStatus
  summary: AnalyticsOverview
  events: AnalyticsEvent[]
  payments: PaymentDetail[]
  errorMessage?: string
  onRetry?: () => void
}

export default function CreatorAnalytics({
  status,
  summary,
  events,
  payments,
  errorMessage,
  onRetry,
}: CreatorAnalyticsProps) {
  return (
    <div className="ca-root">
      <div className="ca-page-head">
        <h1 className="ca-page-head__title">Analytics</h1>
        <p className="ca-page-head__sub">
          Track ticket sales, revenue and attendance across your events.
        </p>
      </div>

      {status === "loading" && <AnalyticsSkeleton />}

      {status === "error" && (
        <section className="ca-card">
          <StateMessage
            role="alert"
            tone="danger"
            icon={AlertTriangle}
            title="We couldn't load your analytics"
            text={
              errorMessage ??
              "Something went wrong while loading this page. Check your connection and try again."
            }
            action={
              onRetry ? (
                <button
                  type="button"
                  className="ca-btn ca-btn--primary"
                  onClick={onRetry}
                >
                  <RefreshCw size={16} aria-hidden="true" />
                  Try again
                </button>
              ) : undefined
            }
          />
        </section>
      )}

      {status === "ready" && events.length === 0 && (
        <>
          <SummaryCards summary={summary} />
          <section className="ca-card">
            <StateMessage
              icon={BarChart3}
              title="No analytics yet"
              text="Once you publish an event and start selling tickets, your sales, revenue and attendance will show up here."
              action={
                <Link to="/creator/events/new" className="ca-btn ca-btn--primary">
                  <Plus size={16} aria-hidden="true" />
                  Create event
                </Link>
              }
            />
          </section>
        </>
      )}

      {status === "ready" && events.length > 0 && (
        <div className="ca-stack">
          <SummaryCards summary={summary} />

          <EventPerformanceTable events={events} />

          <div className="ca-charts">
            <BarChartCard
              id="sales"
              title="Ticket sales by event"
              description="Number of tickets sold per event."
              tone="primary"
              emptyTitle="No ticket sales yet"
              emptyText="Ticket sales will be charted here once tickets are sold."
              items={events.map((event) => ({
                id: event.eventId,
                label: event.title,
                value: event.ticketsPurchased,
                displayValue: formatNumber(event.ticketsPurchased),
              }))}
            />

            <BarChartCard
              id="revenue"
              title="Revenue by event"
              description="Gross ticket revenue per event."
              tone="teal"
              emptyTitle="No revenue yet"
              emptyText="Revenue will be charted here once tickets are sold."
              items={events.map((event) => ({
                id: event.eventId,
                label: event.title,
                value: event.revenueNaira,
                displayValue: formatNaira(event.revenueNaira),
              }))}
            />

            <div className="ca-charts__wide">
              <AttendanceChart events={events} />
            </div>
          </div>

          <PaymentsTable payments={payments} />
        </div>
      )}
    </div>
  )
}
