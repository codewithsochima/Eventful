import type { Event } from "../types"

export const previewEvents: Event[] = [
  {
    _id: "preview-event-1",
    title: "Sample Food Festival",
    description:
      "A sample description that shows how event details appear in the form.\n\nIt can span several lines and paragraphs.",
    venue: "Sample Pleasure Park",
    category: "Food & Drink",
    city: "Port Harcourt",
    state: "Rivers",
    startDate: "2027-03-13T15:00:00.000Z",
    endDate: "2027-03-13T21:00:00.000Z",
    ticketPrice: 5000,
    totalTickets: 300,
    creator: "preview-creator",
    creatorReminderTimes: ["1_day", "1_hour"],
    status: "published"
  },
  {
    _id: "preview-event-2",
    title: "Sample Tech Meetup",
    description: "A sample description for a free community meetup.",
    venue: "Sample Innovation Hub",
    category: "Business",
    city: "Lagos",
    state: "Lagos",
    startDate: "2027-03-20T09:00:00.000Z",
    endDate: "2027-03-20T13:00:00.000Z",
    ticketPrice: 0,
    totalTickets: 120,
    creator: "preview-creator",
    creatorReminderTimes: ["1_week"],
    status: "published"
  },
  {
    _id: "preview-event-3",
    title: "Sample Live Music Night",
    description: "A sample description for a draft event that is not published yet.",
    venue: "Sample Garden Arena",
    category: "Music",
    city: "Abuja",
    state: "Federal Capital Territory",
    startDate: "2027-04-03T18:00:00.000Z",
    endDate: "2027-04-03T23:00:00.000Z",
    ticketPrice: 3500,
    totalTickets: 500,
    creator: "preview-creator",
    creatorReminderTimes: [],
    status: "draft"
  },
  {
    _id: "preview-event-4",
    title: "Sample Community Workshop",
    description: "A sample draft with no category, city or state filled in.",
    venue: "Sample Community Hall",
    startDate: "2027-04-17T10:00:00.000Z",
    endDate: "2027-04-17T14:00:00.000Z",
    ticketPrice: 1500,
    totalTickets: 60,
    creator: "preview-creator",
    creatorReminderTimes: ["1_day"],
    status: "draft"
  },
  {
    _id: "preview-event-5",
    title: "Sample Art Exhibition",
    description: "A sample description for an event that was cancelled.",
    venue: "Sample Gallery",
    category: "Arts",
    city: "Owerri",
    state: "Imo",
    startDate: "2027-02-27T12:00:00.000Z",
    endDate: "2027-02-27T18:00:00.000Z",
    ticketPrice: 2000,
    totalTickets: 80,
    creator: "preview-creator",
    creatorReminderTimes: [],
    status: "cancelled"
  }
]