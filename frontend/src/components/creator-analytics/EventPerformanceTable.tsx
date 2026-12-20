
import type { AnalyticsEvent, EventStatus } from "./types"
import StatusBadge from "./StatusBadge"
import type { BadgeTone } from "./StatusBadge"
import {
  formatEventDate,
  formatNaira,
  formatNumber,
} from "./utils"

interface EventPerformanceTableProps {
  events: AnalyticsEvent[]
}

const STATUS_TONE: Record<EventStatus, BadgeTone> = {
  published: "success",
  draft: "neutral",
  cancelled: "danger",
}

export default function EventPerformanceTable({
  events,
}: EventPerformanceTableProps) {
  return (
    <section className="ca-card" aria-labelledby="ca-performance-title">
      <div className="ca-card__head">
        <div>
          <h2 id="ca-performance-title" className="ca-card__title">
            Event performance
          </h2>
          <p className="ca-card__sub">
            Sales, check-in and revenue for each of your events.
          </p>
        </div>
      </div>

      {events.length === 0 ? (
        <p className="ca-empty-text">No event performance data is available yet.</p>
      ) : (
        <div className="ca-table-wrap">
          <table className="ca-table ca-table--events">
            <caption className="ca-sr-only">Event performance</caption>
            <thead>
              <tr>
                <th scope="col">Event</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
                <th scope="col" className="ca-num">Ticket price</th>
                <th scope="col" className="ca-num">Tickets sold</th>
                <th scope="col" className="ca-num">Verified attendees</th>
                <th scope="col" className="ca-num">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.eventId}>
                  <td
                    data-label="Event"
                    className="ca-cell-title ca-table__primary"
                  >
                    {event.title}
                  </td>
                  <td data-label="Status">
                    <StatusBadge
                      label={event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      tone={STATUS_TONE[event.status]}
                    />
                  </td>
                  <td data-label="Date">{formatEventDate(event.startDate)}</td>
                  <td data-label="Ticket price" className="ca-num">
                    {formatNaira(event.ticketPrice)}
                  </td>
                  <td data-label="Tickets sold" className="ca-num">
                    {formatNumber(event.ticketsPurchased)}
                  </td>
                  <td data-label="Verified attendees" className="ca-num">
                    {formatNumber(event.attendeesVerified)}
                  </td>
                  <td data-label="Revenue" className="ca-num ca-table__primary">
                    {formatNaira(event.revenueNaira)}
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
