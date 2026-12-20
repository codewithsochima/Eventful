
import { UserCheck } from "lucide-react"
import StateMessage from "./StateMessage"
import type { AnalyticsEvent } from "./types"
import { formatNumber } from "./utils"

interface AttendanceChartProps {
  events: AnalyticsEvent[]
}

export default function AttendanceChart({ events }: AttendanceChartProps) {
  const rows = events.filter((event) => event.ticketsPurchased > 0)

  return (
    <section className="ca-card" aria-labelledby="ca-chart-attendance">
      <div className="ca-card__head">
        <div>
          <h2 id="ca-chart-attendance" className="ca-card__title">
            Attendance performance
          </h2>
          <p className="ca-card__sub">
            Verified attendees compared with tickets sold.
          </p>
        </div>

        {rows.length > 0 && (
          <ul className="ca-legend" aria-hidden="true">
            <li>
              <span className="ca-legend__dot ca-legend__dot--verified" />
              Verified
            </li>
            <li>
              <span className="ca-legend__dot ca-legend__dot--sold" />
              Tickets sold
            </li>
          </ul>
        )}
      </div>

      {rows.length === 0 ? (
        <StateMessage
          compact
          icon={UserCheck}
          title="No attendance data yet"
          text="Attendance results appear once tickets are sold and attendees are verified."
        />
      ) : (
        <ul className="ca-bars ca-bars--primary" aria-label="Attendance performance">
          {rows.map((event) => {
            const percentage = Math.min(
              100,
              Math.round(
                (event.attendeesVerified / event.ticketsPurchased) * 100
              )
            )

            return (
              <li key={event.eventId} className="ca-bar">
                <div className="ca-bar__top">
                  <span className="ca-bar__label" title={event.title}>
                    {event.title}
                  </span>
                  <span
                    className={`ca-bar__value ${
                      percentage === 0 ? "ca-bar__value--muted" : ""
                    }`}
                  >
                    {formatNumber(event.attendeesVerified)} /{" "}
                    {formatNumber(event.ticketsPurchased)} · {percentage}%
                  </span>
                </div>

                <div className="ca-bar__track" aria-hidden="true">
                  <span
                    className="ca-bar__fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
