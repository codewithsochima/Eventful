
import { X } from "lucide-react"
import { Link } from "react-router-dom"
import { NAV_ITEMS } from "./sampleData"

interface CreatorSidebarProps {
  activeHref: string
  isOpen: boolean
  onClose: () => void
}

const AVAILABLE_ROUTES = [
  "/creator/dashboard",
  "/creator/events",
  "/creator/events/new",
  "/creator/analytics",
  "/creator/orders",
]

export default function CreatorSidebar({
  activeHref,
  isOpen,
  onClose,
}: CreatorSidebarProps) {
  return (
    <>
      <div
        className={`cd-overlay ${isOpen ? "cd-overlay--visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="creator-sidebar"
        className={`cd-sidebar ${isOpen ? "cd-sidebar--open" : ""}`}
        aria-label="Creator navigation"
      >
        <div className="cd-sidebar__mobile-head">
          <span className="cd-sidebar__mobile-title">Menu</span>

          <button
            type="button"
            className="cd-icon-btn"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Creator menu">
          <ul className="cd-nav">
            {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
              const isActive = href === activeHref
              const isAvailable = AVAILABLE_ROUTES.includes(href)

              return (
                <li key={href}>
                  {isAvailable ? (
                    <Link
                      to={href}
                      className={`cd-nav__link ${isActive ? "cd-nav__link--active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={onClose}
                    >
                      <Icon size={20} aria-hidden="true" />
                      <span>{label}</span>
                    </Link>
                  ) : (
                    <span
                      className="cd-nav__link"
                      aria-disabled="true"
                      title="Coming soon"
                    >
                      <Icon size={20} aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}
