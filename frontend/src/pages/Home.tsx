
import { useEffect, useMemo, useRef, useState } from "react"
import type { CSSProperties } from "react"
import { Link, useLocation, useSearchParams } from "react-router-dom"
import {
  ArrowUpRight,
  CalendarX,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react"
import EventCard from "../components/EventCard"
import { useAuth } from "../context/AuthContext"
import {
  categories,
  destinations,
  mainCities,
  popularCities,
  states,
  whenOptions
} from "../constants/discovery"
import type { WhenFilter } from "../constants/discovery"
import { getPublishedEvents } from "../services/events"
import {
  discoverPath,
  formatEventDateTime,
  getDateParts,
  isWhenFilter,
  matchesWhen,
  normalize
} from "../utils/events"
import type { Event } from "../types"
import "../styles/home.css"

const PAGE_SIZE = 8

const heroImages = [
  "/images/hero-concert.jpg",
  "/images/conference.jpg",
  "/images/art-exhibition.jpg",
  "/images/food-market.jpg"
]

function getEventImage(event: Event) {
  switch (event.category) {
    case "Music":
    case "Nightlife":
      return "/images/hero-concert.jpg"
    case "Business":
      return "/images/conference.jpg"
    case "Arts":
      return "/images/art-exhibition.jpg"
    case "Food & Drink":
      return "/images/food-market.jpg"
    case "Holidays":
    case "Hobbies":
    case "Other":
    default:
      return "/images/hero-concert.jpg"
  }
}

export default function Home() {
  const { user } = useAuth()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [attempt, setAttempt] = useState(0)
  const [now] = useState(() => new Date())
  const [visible, setVisible] = useState({ key: "", count: PAGE_SIZE })
  const [heroSlide, setHeroSlide] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  const query = searchParams.get("q") ?? ""
  const cityParam = searchParams.get("city") ?? ""
  const state = searchParams.get("state") ?? ""
  const categoryParam = searchParams.get("category") ?? ""
  const whenParam = searchParams.get("when") ?? ""

  const activeCategory = categories.find((item) => item.name === categoryParam)?.name
  const activeWhen: WhenFilter = isWhenFilter(whenParam) ? whenParam : ""

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroImages.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    let cancelled = false

    getPublishedEvents()
      .then((response) => {
        if (!cancelled) setEvents(response.events ?? [])
      })
      .catch((caught) => {
        if (!cancelled) {
          setError(caught instanceof Error ? caught.message : "Unable to load events")
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  useEffect(() => {
    if (location.hash === "#events") {
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })
    }
  }, [location.hash, location.key])

  function retry() {
    setError("")
    setLoading(true)
    setAttempt((value) => value + 1)
  }

  function updateParams(changes: Record<string, string>) {
    const next = new URLSearchParams(searchParams)

    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }

    setSearchParams(next)
  }

  function clearFilters() {
    setSearchParams(new URLSearchParams())
  }

  function scrollDestinations(direction: -1 | 1) {
    const track = trackRef.current
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" })
  }

  const cityOptions = useMemo(() => {
    const unique = new Map<string, string>()

    for (const name of [...mainCities, ...events.map((item) => item.city ?? "")]) {
      const key = normalize(name)
      if (key && !unique.has(key)) unique.set(key, name.trim())
    }

    return [...unique.values()]
  }, [events])

  const selectedCity =
    cityOptions.find((name) => normalize(name) === normalize(cityParam)) ?? cityParam

  const cityCounts = useMemo(() => {
    const counts = new Map<string, number>()

    for (const item of events) {
      const key = normalize(item.city)
      if (key) counts.set(key, (counts.get(key) ?? 0) + 1)
    }

    return counts
  }, [events])

  const filteredEvents = useMemo(() => {
    const term = normalize(query)

    return events.filter((item) => {
      if (term && !normalize(`${item.title} ${item.venue} ${item.description}`).includes(term)) {
        return false
      }
      if (selectedCity && normalize(item.city) !== normalize(selectedCity)) return false
      if (state && normalize(item.state) !== normalize(state)) return false
      if (activeCategory && item.category !== activeCategory) return false
      return matchesWhen(item, activeWhen, now)
    })
  }, [events, query, selectedCity, state, activeCategory, activeWhen, now])

  const featured = useMemo(
    () =>
      events.reduce<Event | null>(
        (soonest, item) =>
          !soonest || new Date(item.startDate) < new Date(soonest.startDate)
            ? item
            : soonest,
        null
      ),
    [events]
  )

  const filterKey = [query, selectedCity, state, activeCategory, activeWhen].join("|")
  const visibleCount = visible.key === filterKey ? visible.count : PAGE_SIZE
  const hasFilters = Boolean(query || selectedCity || state || activeCategory || activeWhen)
  const place = selectedCity || state || "Nigeria"
  const heading = `${activeCategory ? `${activeCategory} events` : "Events"} in ${place}`
  const canCreate = !user || user.role === "creator"
  const createTarget = user?.role === "creator" ? "/creator/events/new" : "/register"

  function renderHeroSlides() {
    return (
      <>
        <div className="home-banner-slides" aria-hidden="true">
          {heroImages.map((image, index) => (
            <div
              className={index === heroSlide ? "home-banner-slide is-active" : "home-banner-slide"}
              key={image}
              style={{ backgroundImage: `url("${image}")` }}
            />
          ))}
        </div>

        <div className="home-banner-dots" aria-label="Choose featured background image">
          {heroImages.map((image, index) => (
            <button
              key={image}
              type="button"
              className={index === heroSlide ? "home-banner-dot is-active" : "home-banner-dot"}
              aria-label={`Show slide ${index + 1}`}
              aria-pressed={index === heroSlide}
              onClick={() => setHeroSlide(index)}
            />
          ))}
        </div>
      </>
    )
  }

  return (
    <main className="home">
      <h1 className="sr-only">Eventful: discover events in Nigeria</h1>

      <div className="container">
        {loading ? (
          <section className="home-banner home-banner-loading" aria-hidden="true" />
        ) : featured ? (
          <section className="home-banner" aria-label="Featured event">
            {renderHeroSlides()}
            <div className="home-banner-copy">
              <p className="home-banner-kicker">Next up on Eventful</p>
              <h2>{featured.title}</h2>
              <p className="home-banner-meta">
                {formatEventDateTime(featured.startDate)} • {featured.venue}
              </p>
              <Link to={`/events/${featured._id}`} className="btn btn-pill-light">
                Get tickets
              </Link>
            </div>
            <div className="home-banner-date" aria-hidden="true">
              <span className="home-banner-day">{getDateParts(featured.startDate).day}</span>
              <span className="home-banner-month">{getDateParts(featured.startDate).month}</span>
            </div>
          </section>
        ) : (
          <section className="home-banner" aria-label="Welcome">
            {renderHeroSlides()}
            <div className="home-banner-copy">
              <h2>Find your next event in Nigeria</h2>
              <p className="home-banner-meta">
                Browse what’s on near you, or host your own event on Eventful.
              </p>
              <div className="home-banner-actions">
                <a href="#events" className="btn btn-pill-light">
                  Browse events
                </a>
                {canCreate && (
                  <Link to={createTarget} className="btn btn-pill-outline">
                    Create an event
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="home-categories" aria-label="Event categories">
          <ul>
            {categories.map(({ name, label, icon: Icon }) => {
              const active = activeCategory === name

              return (
                <li key={name}>
                  <button
                    type="button"
                    className={active ? "home-category is-active" : "home-category"}
                    aria-pressed={active}
                    onClick={() => updateParams({ category: active ? "" : name })}
                  >
                    <span className="home-category-circle">
                      <Icon size={32} strokeWidth={1.5} />
                    </span>
                    <span className="home-category-label">{label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <section className="home-browse" id="events">
        <div className="home-browse-bar">
          <div className="container">
            <div className="home-location">
              <span>Browsing events in</span>
              <span className="home-location-picker">
                <span className="home-location-value">{selectedCity || "All Nigeria"}</span>
                <ChevronDown size={20} aria-hidden="true" />
                <select
                  value={selectedCity}
                  onChange={(event) => updateParams({ city: event.target.value })}
                  aria-label="Choose a city"
                >
                  <option value="">All Nigeria</option>
                  {cityOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </span>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="home-tabs" role="group" aria-label="Filter events">
            {whenOptions.map((option) => (
              <button
                type="button"
                key={option.label}
                className={activeWhen === option.value ? "home-tab is-active" : "home-tab"}
                aria-pressed={activeWhen === option.value}
                onClick={() => updateParams({ when: option.value })}
              >
                {option.label}
              </button>
            ))}
          </div>

          <h2 className="home-heading">{heading}</h2>

          {(query || state) && (
            <div className="home-chips">
              {query && (
                <button
                  type="button"
                  className="home-chip"
                  onClick={() => updateParams({ q: "" })}
                  aria-label={`Remove search for ${query}`}
                >
                  Search: {query}
                  <X size={14} />
                </button>
              )}
              {state && (
                <button
                  type="button"
                  className="home-chip"
                  onClick={() => updateParams({ state: "" })}
                  aria-label={`Remove ${state} state filter`}
                >
                  State: {state}
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {loading ? (
            <div className="home-grid" aria-hidden="true">
              {Array.from({ length: 4 }, (_, index) => (
                <div className="home-skeleton" key={index}>
                  <div className="home-skeleton-media" />
                  <div className="home-skeleton-line" />
                  <div className="home-skeleton-line home-skeleton-short" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="home-message" role="alert">
              <h3>We couldn’t load events</h3>
              <p>{error}</p>
              <button type="button" className="btn btn-outline" onClick={retry}>
                Try again
              </button>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="home-message">
              <span className="home-message-icon">
                <CalendarX size={28} />
              </span>
              {hasFilters ? (
                <>
                  <h3>No events match your filters</h3>
                  <p>Try another city, category or date, or clear your filters.</p>
                  <button type="button" className="btn btn-outline" onClick={clearFilters}>
                    Clear filters
                  </button>
                </>
              ) : (
                <>
                  <h3>No events are live yet</h3>
                  <p>Published events will appear here as soon as creators add them.</p>
                  {canCreate && (
                    <Link to={createTarget} className="btn btn-primary">
                      Create an event
                    </Link>
                  )}
                </>
              )}
            </div>
          ) : (
            <>
              <div className="home-grid">
                {filteredEvents.slice(0, visibleCount).map((item) => (
                  <EventCard
                    event={item}
                    imageUrl={getEventImage(item)}
                    key={item._id}
                  />
                ))}
              </div>

              {filteredEvents.length > visibleCount && (
                <div className="home-more">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() =>
                      setVisible({ key: filterKey, count: visibleCount + PAGE_SIZE })
                    }
                  >
                    See more events
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <div className="home-band">
        <div className="container">
          <div className="home-band-head">
            <h2>Top destinations in Nigeria</h2>
            <div className="home-arrows">
              <button type="button" aria-label="Previous destinations" onClick={() => scrollDestinations(-1)}>
                <ChevronLeft size={20} />
              </button>
              <button type="button" aria-label="Next destinations" onClick={() => scrollDestinations(1)}>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="home-destinations" ref={trackRef}>
            {destinations.map((destination, index) => {
              const count = cityCounts.get(normalize(destination.name)) ?? 0
              const style = destination.image
                ? ({ "--tile-image": `url(${destination.image})` } as CSSProperties)
                : undefined

              return (
                <Link
                  key={destination.name}
                  to={discoverPath({ city: destination.name })}
                  className="home-destination"
                  data-tone={index % 5}
                  style={style}
                >
                  <span className="home-destination-name">{destination.name}</span>
                  {count > 0 && (
                    <span className="home-destination-count">
                      {count} {count === 1 ? "event" : "events"}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>

          <h2 className="home-band-title">Popular cities</h2>
          <div className="home-pills home-pills-row">
            {popularCities.map((city) => (
              <Link key={city} to={discoverPath({ city })} className="home-pill">
                Things to do in {city}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>

          <h2 className="home-band-title">Explore by State</h2>
          <div className="home-pills home-pills-grid">
            {states.map((name) => (
              <Link key={name} to={discoverPath({ state: name })} className="home-pill">
                {name}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {canCreate && (
        <section className="container">
          <div className="home-creator">
            <div>
              <h2>Hosting an event?</h2>
              <p>
                Create your event on Eventful, sell tickets with Paystack and check
                guests in with QR codes.
              </p>
            </div>
            <Link to={createTarget} className="btn btn-primary">
              Create an event
            </Link>
          </div>
        </section>
      )}
    </main>
  )
}
