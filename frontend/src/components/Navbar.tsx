import { useState } from "react"
import type { FormEvent } from "react"
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom"
import { MapPin, Menu, Search, X } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { mainCities } from "../constants/discovery"
import { normalize } from "../utils/events"
import "../styles/header.css"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [menuOpen, setMenuOpen] = useState(false)

  const query = searchParams.get("q") ?? ""
  const city = searchParams.get("city") ?? ""
  const selectedCity =
    mainCities.find((name) => normalize(name) === normalize(city)) ?? city
  const cityOptions =
    selectedCity && !mainCities.includes(selectedCity)
      ? [...mainCities, selectedCity]
      : mainCities

  const isCreator = user?.role === "creator"
  const isEventee = user?.role === "eventee"
  const showCreate = !user || isCreator
  const showTickets = !user || isEventee

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const next = new URLSearchParams(searchParams)
    const queryValue = String(form.get("q") ?? "").trim()
    const cityValue = String(form.get("city") ?? "")

    if (queryValue) next.set("q", queryValue)
    else next.delete("q")

    if (cityValue) next.set("city", cityValue)
    else next.delete("city")

    const search = next.toString()
    setMenuOpen(false)
    navigate({ pathname: "/", search: search ? `?${search}` : "", hash: "#events" })
  }

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate("/")
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-brand" onClick={closeMenu}>
          eventful
        </Link>

        <button
          type="button"
          className="header-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <form
          className="header-search"
          role="search"
          onSubmit={handleSearch}
          key={searchParams.toString()}
        >
          <label className="header-search-field">
            <Search size={18} aria-hidden="true" />
            <input
              name="q"
              type="search"
              placeholder="Search events"
              defaultValue={query}
              aria-label="Search events"
            />
          </label>

          <span className="header-search-divider" aria-hidden="true" />

          <label className="header-search-field header-search-location">
            <MapPin size={18} aria-hidden="true" />
            <select name="city" defaultValue={selectedCity} aria-label="Location">
              <option value="">All Nigeria</option>
              {cityOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="header-search-button" aria-label="Search">
            <Search size={18} />
          </button>
        </form>

        <nav
          id="site-menu"
          className={menuOpen ? "header-nav is-open" : "header-nav"}
          aria-label="Main"
        >
          <NavLink
            to="/events"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "header-link is-active" : "header-link"
            }
          >
            Find Events
          </NavLink>

          {showCreate && (
            <Link
              to={isCreator ? "/creator/events/new" : "/register"}
              className="btn btn-primary header-create"
              onClick={closeMenu}
            >
              Create Events
            </Link>
          )}

          {showTickets && (
            <Link
              to={isEventee ? "/eventee/tickets" : "/login"}
              className="header-link"
              onClick={closeMenu}
            >
              {isEventee ? "My tickets" : "Find my tickets"}
            </Link>
          )}

          {user ? (
            <>
              <Link
                to={isCreator ? "/creator/dashboard" : "/eventee/dashboard"}
                className="header-link"
                onClick={closeMenu}
              >
                Dashboard
              </Link>
              <button type="button" className="header-link" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="header-link" onClick={closeMenu}>
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
