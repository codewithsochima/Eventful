
import { CalendarHeart, Menu, Plus } from "lucide-react"
import { Link } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

interface CreatorHeaderProps {
  pageTitle: string
  isMenuOpen: boolean
  onMenuToggle: () => void
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")
}

export default function CreatorHeader({
  pageTitle,
  isMenuOpen,
  onMenuToggle,
}: CreatorHeaderProps) {
  const { user } = useAuth()
  const creatorName = user?.fullName || "Creator"
  const initials = getInitials(creatorName) || "C"

  return (
    <header className="cd-header">
      <div className="cd-header__left">
        <button
          type="button"
          className="cd-icon-btn cd-header__menu"
          onClick={onMenuToggle}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="creator-sidebar"
        >
          <Menu size={22} aria-hidden="true" />
        </button>

        <Link to="/" className="cd-brand" aria-label="Eventful home">
          <span className="cd-brand__mark">
            <CalendarHeart size={18} aria-hidden="true" />
          </span>
          <span className="cd-brand__name">Eventful</span>
        </Link>

        <nav className="cd-breadcrumb" aria-label="Breadcrumb">
          <span>Creator</span>
          <span className="cd-breadcrumb__sep">/</span>
          <span className="cd-breadcrumb__current">{pageTitle}</span>
        </nav>
      </div>

      <div className="cd-header__right">
        <Link
          to="/creator/events/new"
          className="cd-btn cd-btn--primary cd-header__create"
        >
          <Plus size={18} aria-hidden="true" />
          <span>Create event</span>
        </Link>

        <div className="cd-profile" aria-label={`Signed in as ${creatorName}`}>
          <span className="cd-avatar" aria-hidden="true">
            {initials}
          </span>
          <span className="cd-profile__name">{creatorName}</span>
        </div>
      </div>
    </header>
  )
}
