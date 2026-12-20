import { Link } from "react-router-dom";
import { Compass, Ticket, MapPin, ChevronRight, type LucideIcon } from "lucide-react";
import type { QuickActionLink } from "../../types/eventeeDashboard";

const ICONS: Record<QuickActionLink["icon"], LucideIcon> = {
  compass: Compass,
  ticket: Ticket,
  "map-pin": MapPin,
};

export default function QuickActions({ actions }: { actions: QuickActionLink[] }) {
  return (
    <section className="ed-card ed-panel" aria-labelledby="ed-quick">
      <h2 id="ed-quick" className="ed-panel__title">Quick actions</h2>
      <ul className="ed-quick">
        {actions.map((a) => {
          const Icon = ICONS[a.icon];
          return (
            <li key={a.id}>
              <Link to={a.to} className="ed-quick__link">
                <span className="ed-quick__icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="ed-quick__text">
                  <strong>{a.label}</strong>
                  <span className="ed-muted">{a.description}</span>
                </span>
                <ChevronRight size={18} aria-hidden="true" className="ed-quick__chev" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}