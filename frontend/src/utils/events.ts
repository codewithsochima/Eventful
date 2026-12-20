
import { whenOptions } from "../constants/discovery"
import type { WhenFilter } from "../constants/discovery"
import type { Event } from "../types"

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  weekday: "short",
  day: "numeric",
  month: "short"
})

const timeFormat = new Intl.DateTimeFormat("en-NG", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true
})

const monthFormat = new Intl.DateTimeFormat("en-NG", { month: "short" })

export function formatEventDateTime(isoDate: string) {
  const date = new Date(isoDate)
  return `${dateFormat.format(date)} • ${timeFormat.format(date).toUpperCase()}`
}

export function formatEventSchedule(startDate: string, endDate: string) {
  const start = new Date(startDate)
  const end = new Date(endDate)

  if (start.toDateString() === end.toDateString()) {
    return [
      dateFormat.format(start),
      `${timeFormat.format(start).toUpperCase()} – ${timeFormat.format(end).toUpperCase()}`
    ]
  }

  return [
    `Starts: ${formatEventDateTime(startDate)}`,
    `Ends: ${formatEventDateTime(endDate)}`
  ]
}

export function getMapUrl(event: Event) {
  const location = [event.venue, event.city, event.state]
    .filter(Boolean)
    .join(", ")

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`
}

export function getDateParts(isoDate: string) {
  const date = new Date(isoDate)
  return { day: String(date.getDate()), month: monthFormat.format(date) }
}

export function formatPrice(price: number) {
  return price === 0 ? "Free" : `₦${price.toLocaleString("en-NG")}`
}

export function normalize(value?: string) {
  return (value ?? "").trim().toLowerCase()
}

export function isWhenFilter(value: string): value is WhenFilter {
  return whenOptions.some((option) => option.value === value)
}

export function discoverPath(params: Record<string, string>) {
  const search = new URLSearchParams(params).toString()
  return `/${search ? `?${search}` : ""}#events`
}

function startOfDay(date: Date) {
  const result = new Date(date)
  result.setHours(0, 0, 0, 0)
  return result
}

function endOfDay(date: Date) {
  const result = new Date(date)
  result.setHours(23, 59, 59, 999)
  return result
}

export function matchesWhen(event: Event, when: WhenFilter, now: Date) {
  if (when === "") return true
  if (when === "free") return event.ticketPrice === 0

  let rangeStart: Date
  let rangeEnd: Date

  if (when === "today") {
    rangeStart = startOfDay(now)
    rangeEnd = endOfDay(now)
  } else {
    const day = now.getDay()
    const saturday = new Date(now)
    saturday.setDate(now.getDate() + (day === 0 ? -1 : 6 - day))
    const sunday = new Date(saturday)
    sunday.setDate(saturday.getDate() + 1)
    rangeStart = startOfDay(saturday)
    rangeEnd = endOfDay(sunday)
  }

  return (
    new Date(event.startDate) <= rangeEnd && new Date(event.endDate) >= rangeStart
  )
}
