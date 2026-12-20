
import { CheckCircle2, Clock, ShoppingBag, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { OrderSummary } from "./types";

interface Card {
  id: string;
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone: "primary" | "success" | "warning";
}

export default function SummaryCards({
  summary,
}: {
  summary: OrderSummary;
}) {
  const cards: Card[] = [
    {
      id: "orders",
      label: "Total orders",
      value: summary.totalOrders.toLocaleString("en-NG"),
      hint: "All recorded ticket orders",
      icon: ShoppingBag,
      tone: "primary",
    },
    {
      id: "tickets",
      label: "Total tickets sold",
      value: summary.ticketsSold.toLocaleString("en-NG"),
      hint: "Successfully paid tickets",
      icon: Ticket,
      tone: "primary",
    },
    {
      id: "confirmed",
      label: "Confirmed payments",
      value: summary.confirmedPayments.toLocaleString("en-NG"),
      hint: "Paid tickets not yet used",
      icon: CheckCircle2,
      tone: "success",
    },
    {
      id: "pending",
      label: "Pending payments",
      value: summary.pendingPayments.toLocaleString("en-NG"),
      hint: "Awaiting payment confirmation",
      icon: Clock,
      tone: "warning",
    },
  ];

  return (
    <div className="co-stats">
      {cards.map(({ id, label, value, hint, icon: Icon, tone }) => (
        <article key={id} className="co-card co-stat">
          <div className="co-stat__top">
            <span className="co-stat__label">{label}</span>
            <span className={`co-stat__icon co-stat__icon--${tone}`}>
              <Icon size={18} aria-hidden="true" />
            </span>
          </div>
          <p className="co-stat__value">{value}</p>
          <p className="co-stat__hint">{hint}</p>
        </article>
      ))}
    </div>
  );
}
