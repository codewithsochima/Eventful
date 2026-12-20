import { BarChart3 } from "lucide-react";
import StateMessage from "./StateMessage";

export interface BarChartItem {
  id: string;
  label: string;
  value: number;
  displayValue: string;
}

interface BarChartCardProps {
  id: string;
  title: string;
  description: string;
  items: BarChartItem[];
  tone: "primary" | "teal";
  emptyTitle: string;
  emptyText: string;
}

export default function BarChartCard({
  id,
  title,
  description,
  items,
  tone,
  emptyTitle,
  emptyText,
}: BarChartCardProps) {
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const max = sorted.length > 0 ? sorted[0].value : 0;

  return (
    <section className="ca-card" aria-labelledby={`ca-chart-${id}`}>
      <div className="ca-card__head">
        <div>
          <h2 id={`ca-chart-${id}`} className="ca-card__title">
            {title}
          </h2>
          <p className="ca-card__sub">{description}</p>
        </div>
      </div>

      {max === 0 ? (
        <StateMessage
          compact
          icon={BarChart3}
          title={emptyTitle}
          text={emptyText}
        />
      ) : (
        <ul className={`ca-bars ca-bars--${tone}`} aria-label={title}>
          {sorted.map((item) => {
            const pct =
              item.value === 0 ? 0 : Math.max((item.value / max) * 100, 2);
            return (
              <li key={item.id} className="ca-bar">
                <div className="ca-bar__top">
                  <span className="ca-bar__label" title={item.label}>
                    {item.label}
                  </span>
                  <span className="ca-bar__value">{item.displayValue}</span>
                </div>
                <div className="ca-bar__track" aria-hidden="true">
                  <span className="ca-bar__fill" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}