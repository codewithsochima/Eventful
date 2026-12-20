import { CheckCircle2, Clock, Ticket, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TicketSummary } from "./types";

interface Card {
  id: string;
  label: string;
  value: number;
  hint: string;
  icon: LucideIcon;
  tone: "primary" | "success" | "warning" | "used";
}

export default function TicketSummaryCards({
  summary,
}: {
  summary: TicketSummary;
}) {
  const cards: Card[] = [
    {
      id: "total",
      label: "Total tickets",
      value: summary.total,
      hint: `${summary.eventCount} ${summary.eventCount === 1 ? "event" : "events"} · ${summary.upcoming} upcoming`,
      icon: Ticket,
      tone: "primary",
    },
    {
      id: "confirmed",
      label: "Confirmed tickets",
      value: summary.confirmed,
      hint: "Payment verified",
      icon: CheckCircle2,
      tone: "success",
    },
    {
      id: "pending",
      label: "Pending tickets",
      value: summary.pending,
      hint: "Awaiting payment confirmation",
      icon: Clock,
      tone: "warning",
    },
    {
      id: "used",
      label: "Used tickets",
      value: summary.used,
      hint: "Already used for entry",
      icon: UserCheck,
      tone: "used",
    },
  ];

  return (
    <div className="mt-stats">
      {cards.map(({ id, label, value, hint, icon: Icon, tone }) => (
        <article key={id} className="mt-card mt-stat">
          <div className="mt-stat__top">
            <span className="mt-stat__label">{label}</span>
            <span className={`mt-stat__icon mt-stat__icon--${tone}`}>
              <Icon size={18} aria-hidden="true" />
            </span>
          </div>
          <p className="mt-stat__value">{value}</p>
          <p className="mt-stat__hint">{hint}</p>
        </article>
      ))}
    </div>
  );
}