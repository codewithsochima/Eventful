import type { EventeeDashboardData } from "../types/eventeeDashboard";

// Preview data only. Replace with API data when backend integration begins.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;

export const eventeeDashboardPreview: EventeeDashboardData = {
  profile: { firstName: "Alex" },
  summary: [
    { key: "upcoming", label: "Upcoming Events", value: 3, hint: "Next one is tomorrow" },
    { key: "tickets", label: "My Tickets", value: 9, hint: "Across 6 events" },
    { key: "attended", label: "Events Attended", value: 4, hint: "Last one on 6 Dec" },
    { key: "pending", label: "Pending Payments", value: 1, hint: "Awaiting confirmation" },
  ],
  upcomingEvents: [
    {
      id: "evt-lagos-afrobeats-night",
      title: "Afrobeats Live: Lagos Night Edition",
      imageUrl: img("photo-1470229722913-7c0e2dbbafd3"),
      startsAt: "2026-12-21T19:00:00+01:00",
      venue: "Eko Convention Centre",
      city: "Victoria Island",
      state: "Lagos",
      ticketStatus: "confirmed",
      ticketCount: 2,
    },
    {
      id: "evt-ph-tech-summit",
      title: "Garden City Tech Summit 2026",
      imageUrl: img("photo-1540575467063-178a50c2df87"),
      startsAt: "2026-12-27T09:00:00+01:00",
      venue: "Hotel Presidential, Aba Road",
      city: "Port Harcourt",
      state: "Rivers",
      ticketStatus: "confirmed",
      ticketCount: 1,
    },
    {
      id: "evt-abuja-food-fest",
      title: "Abuja Food & Culture Festival",
      imageUrl: img("photo-1555939594-58d7cb561ad1"),
      startsAt: "2027-01-10T12:00:00+01:00",
      venue: "Jabi Lake Park",
      city: "Jabi",
      state: "FCT Abuja",
      ticketStatus: "pending",
      ticketCount: 2,
    },
  ],
  activity: [
    { id: "a1", kind: "purchased", description: "You bought 2 tickets for Afrobeats Live: Lagos Night Edition.", occurredAt: "2026-12-18T14:32:00+01:00" },
    { id: "a2", kind: "payment", description: "Payment confirmed for Garden City Tech Summit 2026.", occurredAt: "2026-12-15T10:05:00+01:00" },
    { id: "a3", kind: "entry", description: "Your ticket was scanned at Lagos Comedy Carnival.", occurredAt: "2026-12-06T18:47:00+01:00" },
    { id: "a4", kind: "reminder", description: "Reminder set for Afrobeats Live: Lagos Night Edition.", occurredAt: "2026-12-05T09:00:00+01:00" },
  ],
  reminders: [
    { id: "r1", eventId: "evt-lagos-afrobeats-night", eventTitle: "Afrobeats Live: Lagos Night Edition", timing: "Tomorrow, 7:00 PM", detail: "Doors open at 6:00 PM", urgent: true },
    { id: "r2", eventId: "evt-ph-tech-summit", eventTitle: "Garden City Tech Summit 2026", timing: "In 7 days", detail: "Reminder scheduled for 26 Dec", urgent: false },
  ],
  recommended: [
    { id: "evt-ph-jazz-evening", title: "Port Harcourt Jazz & Wine Evening", imageUrl: img("photo-1511192336575-5a79af67a629"), category: "Music", startsAt: "2027-01-03T18:00:00+01:00", city: "Port Harcourt", state: "Rivers", priceNaira: 15000 },
    { id: "evt-lagos-startup-expo", title: "Lagos Startup & Founders Expo", imageUrl: img("photo-1515187029135-18ee286d815b"), category: "Business", startsAt: "2027-01-14T10:00:00+01:00", city: "Ikeja", state: "Lagos", priceNaira: 10000 },
    { id: "evt-abuja-art-fair", title: "Abuja Contemporary Art Fair", imageUrl: img("photo-1531243269054-5ebf6f34081e"), category: "Arts", startsAt: "2027-01-22T11:00:00+01:00", city: "Wuse 2", state: "FCT Abuja", priceNaira: 5000 },
    { id: "evt-lagos-run", title: "Lekki 10K Community Run", imageUrl: img("photo-1452626038306-9aae5e071dd3"), category: "Sports", startsAt: "2027-02-01T06:30:00+01:00", city: "Lekki", state: "Lagos", priceNaira: null },
  ],
  quickActions: [
    { id: "q1", label: "Discover Events", description: "See what's on across Nigeria", to: "/", icon: "compass" },
    { id: "q2", label: "My Tickets", description: "Open your tickets and QR codes", to: "/eventee/tickets", icon: "ticket" },
    { id: "q3", label: "Events in Port Harcourt", description: "Find something close by", to: "/?city=Port%20Harcourt", icon: "map-pin" },
    { id: "q4", label: "Events in Lagos", description: "Shows, summits and more", to: "/?city=Lagos", icon: "map-pin" },
  ],
};