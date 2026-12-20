
import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { CheckCircle, CircleAlert, LoaderCircle } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { apiRequest } from "../services/api"

interface VerifyPaymentResponse {
  success: boolean
  message: string
  ticket: {
    ticketCode: string
    status: string
  }
}

type VerificationState =
  | { status: "loading" }
  | { status: "success"; ticketCode: string }
  | { status: "error"; message: string }

export default function PaymentCallback() {
  const { token } = useAuth()
  const [searchParams] = useSearchParams()
  const reference =
    searchParams.get("reference") || searchParams.get("trxref")

  const [state, setState] = useState<VerificationState>({
    status: "loading"
  })

  useEffect(() => {
    let cancelled = false

    async function verifyTicket() {
      if (!reference) {
        setState({
          status: "error",
          message: "No payment reference was provided."
        })
        return
      }

      if (!token) {
        setState({
          status: "error",
          message: "Please log in with the eventee account used to make this payment."
        })
        return
      }

      try {
        const response = await apiRequest<VerifyPaymentResponse>(
          `/tickets/verify/${encodeURIComponent(reference)}`,
          {},
          token
        )

        if (cancelled) return

        if (!response.success || response.ticket.status !== "confirmed") {
          throw new Error("Your payment has not been confirmed.")
        }

        setState({
          status: "success",
          ticketCode: response.ticket.ticketCode
        })
      } catch (error) {
        if (cancelled) return

        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Unable to verify your payment. Please try again."
        })
      }
    }

    void verifyTicket()

    return () => {
      cancelled = true
    }
  }, [reference, token])

  return (
    <main className="event-page">
      <div className="container">
        <div className="event-message">
          {state.status === "loading" && (
            <>
              <span className="event-message-icon">
                <LoaderCircle size={28} />
              </span>
              <h1>Verifying your payment</h1>
              <p>Please wait while we confirm your transaction with Paystack.</p>
            </>
          )}

          {state.status === "success" && (
            <>
              <span className="event-message-icon">
                <CheckCircle size={28} />
              </span>
              <h1>Payment successful!</h1>
              <p>Your ticket has been confirmed.</p>
              <p>
                Ticket code: <strong>{state.ticketCode}</strong>
              </p>
              <div className="event-message-actions">
                <Link to="/" className="btn btn-primary">
                  Explore more events
                </Link>
              </div>
            </>
          )}

          {state.status === "error" && (
            <>
              <span className="event-message-icon">
                <CircleAlert size={28} />
              </span>
              <h1>Payment verification failed</h1>
              <p role="alert">{state.message}</p>
              <div className="event-message-actions">
                <Link to="/" className="btn btn-primary">
                  Return to events
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
