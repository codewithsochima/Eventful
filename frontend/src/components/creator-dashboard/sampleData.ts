
import {
  BarChart3,
  Bell,
  CalendarDays,
  CalendarPlus,
  LayoutDashboard,
  Megaphone,
  Settings,
  Ticket,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react"
import type {
  ActivityItem,
  NavItem,
  StatSummary,
  UpcomingEvent,
} from "./types"

export const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/creator/dashboard", icon: LayoutDashboard },
  { label: "Events", href: "/creator/events", icon: CalendarDays },
  { label: "Create Event", href: "/creator/events/new", icon: CalendarPlus },
  { label: "Analytics", href: "/creator/analytics", icon: BarChart3 },
  { label: "Attendees & Orders", href: "/creator/orders", icon: Users },
  { label: "Check-in", href: "/creator/check-in", icon: UserCheck },
  { label: "Promotion", href: "/creator/promotion", icon: Megaphone },
  { label: "Notifications", href: "/creator/notifications", icon: Bell },
  { label: "Settings", href: "/creator/settings", icon: Settings },
]

export const SAMPLE_CREATOR = {
  name: "Eventful Creator",
  initials: "EC",
}

export const SAMPLE_STATS: StatSummary[] = [
  {
    id: "events",
    label: "Total events",
    value: "12",
    icon: CalendarDays,
  },
  {
    id: "tickets",
    label: "Tickets sold",
    value: "1,284",
    icon: Ticket,
  },
  {
    id: "attendees",
    label: "Total attendees",
    value: "1,156",
    icon: Users,
  },
  {
    id: "revenue",
    label: "Total revenue",
    value: "₦9,640,000",
    icon: Wallet,
  },
]

export const SAMPLE_UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "evt-1",
    title: "Lagos Tech & Founders Summit",
    category: "Business",
    startDate: "2027-01-16T09:00:00+01:00",
    endDate: "2027-01-16T17:00:00+01:00",
    venue: "Eko Convention Centre, Victoria Island",
    city: "Lagos",
    state: "Lagos",
    ticketPrice: 15000,
    ticketsSold: 412,
    totalTickets: 500,
    status: "published",
  },
  {
    id: "evt-2",
    title: "Afrobeats Rooftop Sessions",
    category: "Music",
    startDate: "2027-01-24T19:30:00+01:00",
    endDate: "2027-01-25T01:00:00+01:00",
    venue: "Skyline Terrace, GRA",
    city: "Port Harcourt",
    state: "Rivers",
    ticketPrice: 10000,
    ticketsSold: 150,
    totalTickets: 150,
    status: "published",
  },
  {
    id: "evt-3",
    title: "Abuja Food & Palm Wine Festival",
    category: "Food & Drink",
    startDate: "2027-01-30T12:00:00+01:00",
    endDate: "2027-01-30T20:00:00+01:00",
    venue: "Jabi Lake Park",
    city: "Abuja",
    state: "FCT",
    ticketPrice: 5000,
    ticketsSold: 238,
    totalTickets: 800,
    status: "published",
  },
  {
    id: "evt-4",
    title: "Creative Writers Weekend Workshop",
    category: "Arts",
    startDate: "2027-02-06T10:00:00+01:00",
    endDate: "2027-02-06T16:00:00+01:00",
    venue: "The Hub, Wuse 2",
    city: "Abuja",
    state: "FCT",
    ticketPrice: 0,
    ticketsSold: 0,
    totalTickets: 60,
    status: "draft",
  },
]

export const SAMPLE_ACTIVITY: ActivityItem[] = [
  {
    id: "act-1",
    type: "order",
    message: "A ticket was purchased",
    detail: "Lagos Tech & Founders Summit · 3 tickets",
    time: "12 minutes ago",
  },
  {
    id: "act-2",
    type: "booking",
    message: "An attendee completed a booking",
    detail: "Afrobeats Rooftop Sessions",
    time: "1 hour ago",
  },
  {
    id: "act-3",
    type: "milestone",
    message: "Afrobeats Rooftop Sessions is sold out",
    detail: "150 of 150 tickets sold",
    time: "2 hours ago",
  },
  {
    id: "act-4",
    type: "updated",
    message: "An event was updated",
    detail: "Abuja Food & Palm Wine Festival",
    time: "Yesterday",
  },
  {
    id: "act-5",
    type: "published",
    message: "An event was published",
    detail: "Lagos Tech & Founders Summit",
    time: "3 days ago",
  },
]
