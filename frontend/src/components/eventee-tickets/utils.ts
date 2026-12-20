
import type {
  TicketFilter,
  TicketRecord,
  TicketStatus,
  TicketSummary,
} from "./types";

export const STATUS_LABEL: Record<TicketStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  used: "Used",
};

export const FILTER_OPTIONS: { value: TicketFilter; label: string }[] = [
  { value: "all", label: "All tickets" },
  { value: "upcoming", label: "Upcoming" },
  { value: "pending", label: "Pending" },
  { value: "used", label: "Used" },
];

export function formatNaira(value: number) {
  return `₦${value.toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function formatEventDate(iso: string) {
  return new Date(`${iso.slice(0, 10)}T00:00:00`).toLocaleDateString(
    "en-GB",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Africa/Lagos",
    },
  );
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  });
}

export function isUpcoming(ticket: TicketRecord, now = new Date()) {
  if (ticket.status !== "confirmed") return false;

  const eventEnd = new Date(`${ticket.eventDate.slice(0, 10)}T23:59:59+01:00`);

  return !Number.isNaN(eventEnd.getTime()) && eventEnd >= now;
}

function matchesFilter(
  ticket: TicketRecord,
  filter: TicketFilter,
  now: Date,
) {
  if (filter === "all") return true;
  if (filter === "upcoming") return isUpcoming(ticket, now);
  return ticket.status === filter;
}

export function filterTickets(
  tickets: TicketRecord[],
  filter: TicketFilter,
  query: string,
) {
  const now = new Date();
  const q = query.trim().toLowerCase();

  return tickets.filter((ticket) => {
    if (!matchesFilter(ticket, filter, now)) return false;
    if (!q) return true;

    return (
      ticket.eventTitle.toLowerCase().includes(q) ||
      ticket.venue.toLowerCase().includes(q)
    );
  });
}

export function sortTickets(tickets: TicketRecord[]) {
  const byDate = (a: TicketRecord, b: TicketRecord) =>
    a.eventDate.localeCompare(b.eventDate);

  const current = tickets
    .filter((ticket) => ticket.status !== "used")
    .sort(byDate);

  const past = tickets
    .filter((ticket) => ticket.status === "used")
    .sort(byDate)
    .reverse();

  return [...current, ...past];
}

export function getCounts(
  tickets: TicketRecord[],
): Record<TicketFilter, number> {
  const now = new Date();

  return {
    all: tickets.length,
    upcoming: tickets.filter((ticket) => isUpcoming(ticket, now)).length,
    pending: tickets.filter((ticket) => ticket.status === "pending").length,
    used: tickets.filter((ticket) => ticket.status === "used").length,
  };
}

export function getSummary(tickets: TicketRecord[]): TicketSummary {
  const now = new Date();

  return {
    total: tickets.length,
    confirmed: tickets.filter((ticket) => ticket.status === "confirmed").length,
    pending: tickets.filter((ticket) => ticket.status === "pending").length,
    used: tickets.filter((ticket) => ticket.status === "used").length,
    upcoming: tickets.filter((ticket) => isUpcoming(ticket, now)).length,
    eventCount: new Set(tickets.map((ticket) => ticket.eventTitle)).size,
  };
}
