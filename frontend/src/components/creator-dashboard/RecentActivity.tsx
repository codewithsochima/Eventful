import {
  Activity,
  CheckCircle2,
  Pencil,
  Rocket,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ActivityItem, ActivityType } from "./types";

interface RecentActivityProps {
  items: ActivityItem[];
}

const ICONS: Record<ActivityType, LucideIcon> = {
  order: ShoppingBag,
  published: Rocket,
  booking: CheckCircle2,
  updated: Pencil,
  milestone: Trophy,
};

const TONE: Record<ActivityType, string> = {
  order: "order",
  published: "published",
  booking: "checkin",
  updated: "published",
  milestone: "milestone",
};

export default function RecentActivity({ items }: RecentActivityProps) {
  return (
    <section className="cd-card" aria-labelledby="recent-activity-title">
      <div className="cd-card__head">
        <h2 id="recent-activity-title" className="cd-card__title">
          Recent activity
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="cd-empty cd-empty--compact">
          <span className="cd-empty__icon">
            <Activity size={24} aria-hidden="true" />
          </span>
          <h3 className="cd-empty__title">No activity yet</h3>
          <p className="cd-empty__text">
            Orders, bookings and event updates will appear here.
          </p>
        </div>
      ) : (
        <ul className="cd-activity">
          {items.map((item) => {
            const Icon = ICONS[item.type];
            return (
              <li key={item.id} className="cd-activity__item">
                <span
                  className={`cd-activity__icon cd-activity__icon--${TONE[item.type]}`}
                >
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="cd-activity__body">
                  <p className="cd-activity__message">{item.message}</p>
                  <p className="cd-activity__detail">{item.detail}</p>
                </div>
                <span className="cd-activity__time">{item.time}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}