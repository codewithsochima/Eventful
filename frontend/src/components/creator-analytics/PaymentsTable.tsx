
import { Receipt } from "lucide-react"
import StateMessage from "./StateMessage"
import StatusBadge from "./StatusBadge"
import type { BadgeTone } from "./StatusBadge"
import type { PaymentDetail, PaymentStatus } from "./types"
import { formatAmount, formatPurchaseDate } from "./utils"

interface PaymentsTableProps {
  payments: PaymentDetail[]
}

const STATUS_TONE: Record<PaymentStatus, BadgeTone> = {
  confirmed: "success",
  pending: "warning",
  used: "info",
}

function formatStatus(status: PaymentStatus): string {
  if (status === "used") return "Verified"
  return status.charAt(0).toUpperCase() + status.slice(1)
}

export default function PaymentsTable({ payments }: PaymentsTableProps) {
  return (
    <section className="ca-card" aria-labelledby="ca-payments-title">
      <div className="ca-card__head">
        <div>
          <h2 id="ca-payments-title" className="ca-card__title">
            Payment details
          </h2>
          <p className="ca-card__sub">Most recent ticket payments.</p>
        </div>
      </div>

      {payments.length === 0 ? (
        <StateMessage
          compact
          icon={Receipt}
          title="No payments yet"
          text="Payment details will appear here once attendees buy tickets."
        />
      ) : (
        <div className="ca-table-wrap">
          <table className="ca-table ca-table--wide">
            <caption className="ca-sr-only">Payment details</caption>
            <thead>
              <tr>
                <th scope="col">Event</th>
                <th scope="col">Attendee</th>
                <th scope="col">Email</th>
                <th scope="col" className="ca-num">Amount</th>
                <th scope="col">Currency</th>
                <th scope="col">Payment reference</th>
                <th scope="col">Payment status</th>
                <th scope="col">Purchase date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.ticketId}>
                  <td
                    data-label="Event"
                    className="ca-cell-title ca-table__primary"
                  >
                    {payment.event}
                  </td>
                  <td data-label="Attendee">
                    {payment.eventee?.fullName || "Unknown attendee"}
                  </td>
                  <td data-label="Email" className="ca-cell-wrap">
                    {payment.eventee?.email || "Not available"}
                  </td>
                  <td data-label="Amount" className="ca-num ca-table__primary">
                    {formatAmount(payment.amountNaira)}
                  </td>
                  <td data-label="Currency">{payment.currency}</td>
                  <td data-label="Payment reference">
                    <code className="ca-code">
                      {payment.paymentReference || "Not available"}
                    </code>
                  </td>
                  <td data-label="Payment status">
                    <StatusBadge
                      label={formatStatus(payment.paymentStatus)}
                      tone={STATUS_TONE[payment.paymentStatus]}
                    />
                  </td>
                  <td data-label="Purchase date" className="ca-nowrap">
                    {formatPurchaseDate(payment.purchasedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
