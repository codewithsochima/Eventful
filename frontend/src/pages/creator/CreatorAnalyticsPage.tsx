
import { useCallback, useEffect, useState } from "react"
import CreatorAnalytics from "../../components/creator-analytics/CreatorAnalytics"
import type {
  AnalyticsOverview,
  AnalyticsResponse,
  AnalyticsEvent,
  PaymentDetail,
} from "../../components/creator-analytics/types"
import CreatorDashboardLayout from "../../components/creator-dashboard/CreatorDashboardLayout"
import { useAuth } from "../../context/AuthContext"
import { apiRequest } from "../../services/api"

type AnalyticsStatus = "loading" | "ready" | "error"

const EMPTY_OVERVIEW: AnalyticsOverview = {
  totalEvents: 0,
  totalTicketsPurchased: 0,
  totalAttendees: 0,
  totalRevenueNaira: 0,
  currency: "NGN",
}

export default function CreatorAnalyticsPage() {
  const { token } = useAuth()

  const [status, setStatus] = useState<AnalyticsStatus>("loading")
  const [summary, setSummary] = useState<AnalyticsOverview>(EMPTY_OVERVIEW)
  const [events, setEvents] = useState<AnalyticsEvent[]>([])
  const [payments, setPayments] = useState<PaymentDetail[]>([])
  const [errorMessage, setErrorMessage] = useState("")

  const loadAnalytics = useCallback(async () => {
    if (!token) {
      setStatus("error")
      setErrorMessage("Your session has expired. Please log in again.")
      return
    }

    setStatus("loading")
    setErrorMessage("")

    try {
      const response = await apiRequest<AnalyticsResponse>(
        "/analytics/creator",
        {},
        token
      )

      setSummary(response.overview)
      setEvents(response.events)
      setPayments(response.paymentDetails)
      setStatus("ready")
    } catch (error) {
      setStatus("error")
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load your analytics. Please try again."
      )
    }
  }, [token])

  useEffect(() => {
    void loadAnalytics()
  }, [loadAnalytics])

  return (
    <CreatorDashboardLayout
      pageTitle="Analytics"
      activeHref="/creator/analytics"
    >
      <CreatorAnalytics
        status={status}
        summary={summary}
        events={events}
        payments={payments}
        errorMessage={errorMessage}
        onRetry={() => void loadAnalytics()}
      />
    </CreatorDashboardLayout>
  )
}
