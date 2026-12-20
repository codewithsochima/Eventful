import { ShoppingBag, CircleCheck, ScanLine, BellRing, type LucideIcon } from "lucide-react";
import type { ActivityItem, ActivityKind } from "../../types/eventeeDashboard";
import { formatShortDate } from "./formatters";

const ICONS: Record<ActivityKind, LucideIcon> = {
  purchased: ShoppingBag,
  payment: CircleCheck,
  entry: ScanLine,
  reminder: BellRing,
};

export default function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <section className="ed-card ed-panel" aria-labelledby="ed-activity">
      <h2 id="ed-activity" className="ed-panel__title">Recent activity</h2>
      <ul className="ed-list">
        {items.map((a) => {
          const Icon = ICONS[a.kind];
          return (
            <li key={a.id} className="ed-list__item">
              <span className={`ed-dot ed-dot--${a.kind}`}>
                <Icon size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="ed-list__text">{a.description}</p>
                <time className="ed-muted" dateTime={a.occurredAt}>
                  {formatShortDate(a.occurredAt)}
                </time>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}