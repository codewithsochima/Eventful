import { CalendarCheck, Ticket, BadgeCheck, Clock3, type LucideIcon } from "lucide-react";
import type { SummaryKey, SummaryStat } from "../../types/eventeeDashboard";

const ICONS: Record<SummaryKey, LucideIcon> = {
  upcoming: CalendarCheck,
  tickets: Ticket,
  attended: BadgeCheck,
  pending: Clock3,
};

export default function SummaryCards({ stats }: { stats: SummaryStat[] }) {
  return (
    <section className="ed-summary" aria-label="Summary">
      {stats.map((s) => {
        const Icon = ICONS[s.key];
        return (
          <article key={s.key} className={`ed-card ed-stat ${s.key === "pending" && s.value > 0 ? "ed-stat--warn" : ""}`}>
            <span className="ed-stat__icon">
              <Icon size={20} aria-hidden="true" />
            </span>
            <p className="ed-stat__label">{s.label}</p>
            <p className="ed-stat__value">{s.value}</p>
            <p className="ed-stat__hint">{s.hint}</p>
          </article>
        );
      })}
    </section>
  );
}