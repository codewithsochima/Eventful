
import { Eye } from "lucide-react";
import StatusBadge from "./StatusBadge";
import type { OrderRecord } from "./types";
import { formatDateTime, formatNaira, getInitials } from "./utils";

interface OrdersTableProps {
  orders: OrderRecord[];
  onView: (orderId: string) => void;
}

export default function OrdersTable({ orders, onView }: OrdersTableProps) {
  return (
    <div className="co-table-wrap">
      <table className="co-table">
        <caption className="co-sr-only">Attendees and orders</caption>
        <thead>
          <tr>
            <th scope="col">Attendee name</th>
            <th scope="col">Attendee email</th>
            <th scope="col">Event name</th>
            <th scope="col">Ticket ID</th>
            <th scope="col">Ticket code</th>
            <th scope="col" className="co-num">
              Ticket amount
            </th>
            <th scope="col">Currency</th>
            <th scope="col">Payment reference</th>
            <th scope="col">Payment status</th>
            <th scope="col">Purchase date</th>
            <th scope="col">
              <span className="co-sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td data-label="Attendee name" className="co-cell-title">
                <span className="co-person">
                  <span className="co-avatar" aria-hidden="true">
                    {getInitials(order.attendeeName)}
                  </span>
                  <span className="co-person__name">{order.attendeeName}</span>
                </span>
              </td>
              <td data-label="Attendee email" className="co-cell-wrap">
                {order.attendeeEmail}
              </td>
              <td data-label="Event name" className="co-cell-event">
                {order.eventName}
              </td>
              <td data-label="Ticket ID">
                <code className="co-code">{order.ticketId}</code>
              </td>
              <td data-label="Ticket code">
                <code className="co-code">{order.ticketCode}</code>
              </td>
              <td data-label="Ticket amount" className="co-num co-strong">
                {formatNaira(order.amountKobo)}
              </td>
              <td data-label="Currency">{order.currency}</td>
              <td data-label="Payment reference">
                {order.paymentReference ? (
                  <code className="co-code">{order.paymentReference}</code>
                ) : (
                  <span className="co-muted">Not available</span>
                )}
              </td>
              <td data-label="Payment status">
                <StatusBadge status={order.status} />
              </td>
              <td data-label="Purchase date" className="co-nowrap">
                {formatDateTime(order.purchasedAt)}
              </td>
              <td className="co-cell-action">
                <button
                  type="button"
                  className="co-btn co-btn--secondary co-btn--sm"
                  onClick={() => onView(order.id)}
                  aria-label={`View order details for ${order.attendeeName}`}
                >
                  <Eye size={15} aria-hidden="true" />
                  View details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
