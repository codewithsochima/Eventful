
import type { StatSummary } from "./types"

export default function StatCard({
  label,
  value,
  icon: Icon,
}: StatSummary) {
  return (
    <article className="cd-card cd-stat">
      <div className="cd-stat__top">
        <span className="cd-stat__label">{label}</span>

        <span className="cd-stat__icon">
          <Icon size={18} aria-hidden="true" />
        </span>
      </div>

      <p className="cd-stat__value">{value}</p>
    </article>
  )
}
