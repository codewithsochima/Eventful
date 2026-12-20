
import {
  BriefcaseBusiness,
  CalendarDays,
  Coffee,
  Drama,
  Music,
  MoonStar,
  Palette,
  PartyPopper,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { EventCategory } from "./types"
import "./eventThumb.css"

const ICONS: Record<EventCategory, LucideIcon> = {
  Music,
  Nightlife: MoonStar,
  Arts: Palette,
  Holidays: PartyPopper,
  Hobbies: Drama,
  Business: BriefcaseBusiness,
  "Food & Drink": Coffee,
  Other: CalendarDays,
}

const CATEGORY_CLASSES: Record<EventCategory, string> = {
  Music: "music",
  Nightlife: "nightlife",
  Arts: "arts",
  Holidays: "holidays",
  Hobbies: "hobbies",
  Business: "business",
  "Food & Drink": "food-drink",
  Other: "other",
}

export default function EventThumb({
  category,
}: {
  category?: EventCategory
}) {
  const selectedCategory = category ?? "Other"
  const Icon = ICONS[selectedCategory]

  return (
    <span
      className={`cd-thumb cd-thumb--${CATEGORY_CLASSES[selectedCategory]}`}
      aria-hidden="true"
    >
      <Icon size={26} />
    </span>
  )
}
