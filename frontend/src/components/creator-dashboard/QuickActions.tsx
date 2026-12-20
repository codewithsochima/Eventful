
import {
  CalendarDays,
  CalendarPlus,
  ChevronRight,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Link } from "react-router-dom"

interface QuickAction {
  label: string
  description: string
  href: string
  icon: LucideIcon
}

const ACTIONS: QuickAction[] = [
  {
    label: "Create event",
    description: "Set up tickets, date and venue",
    href: "/creator/events/new",
    icon: CalendarPlus,
  },
  {
    label: "View my events",
    description: "Manage published and draft events",
    href: "/creator/events",
    icon: CalendarDays,
  },
]

export default function QuickActions() {
  return (
    <section className="cd-card" aria-labelledby="quick-actions-title">
      <div className="cd-card__head">
        <h2 id="quick-actions-title" className="cd-card__title">
          Quick actions
        </h2>
      </div>

      <ul className="cd-actions">
        {ACTIONS.map(({ label, description, href, icon: Icon }) => (
          <li key={href}>
            <Link to={href} className="cd-action">
              <span className="cd-action__icon">
                <Icon size={18} aria-hidden="true" />
              </span>

              <span className="cd-action__text">
                <span className="cd-action__label">{label}</span>
                <span className="cd-action__desc">{description}</span>
              </span>

              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
