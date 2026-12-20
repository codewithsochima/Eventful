import { Link } from "react-router-dom";
import { AlarmClock } from "lucide-react";
import type { Reminder } from "../../types/eventeeDashboard";

export default function RemindersList({ reminders }: { reminders: Reminder[] }) {
  return (
    <section className="ed-card ed-panel" aria-labelledby="ed-reminders">
      <h2 id="ed-reminders" className="ed-panel__title">Upcoming reminders</h2>
      {reminders.length === 0 ? (
        <p className="ed-muted">No reminders right now.</p>
      ) : (
        <ul className="ed-list">
          {reminders.map((r) => (
            <li key={r.id} className="ed-list__item">
              <span className={`ed-dot ${r.urgent ? "ed-dot--urgent" : "ed-dot--reminder"}`}>
                <AlarmClock size={16} aria-hidden="true" />
              </span>
              <div>
                <p className={`ed-reminder__timing ${r.urgent ? "is-urgent" : ""}`}>{r.timing}</p>
                <Link to={`/events/${r.eventId}`} className="ed-list__text ed-list__link">
                  {r.eventTitle}
                </Link>
                <p className="ed-muted">{r.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}