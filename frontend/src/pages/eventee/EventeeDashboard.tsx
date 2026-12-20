
import { useCallback, useEffect, useState } from "react";
import {
  DashboardHeader,
  SummaryCards,
  UpcomingEvents,
  ActivityFeed,
  RemindersList,
  RecommendedEvents,
  QuickActions,
} from "../../components/eventee-dashboard";
import { eventeeDashboardPreview } from "../../data/eventeeDashboardPreview";
import type {
  ActivityItem,
  ActivityKind,
  BookedEvent,
  EventeeDashboardData,
  RecommendedEvent,
  Reminder,
  SummaryStat,
  TicketStatus,
} from "../../types/eventeeDashboard";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../services/api";
import "../../styles/eventee-dashboard.css";

interface BackendEvent {
  _id: string;
  title: string;
  description?: string;
  venue: string;
  imageUrl?: string;
  category?: string;
  city?: string;
  state?: string;
  startDate: string;
  endDate?: string;
  ticketPrice: number;
  status?: string;
}

interface BackendTicket {
  _id: string;
  event: BackendEvent | null;
  amount: number;
  currency: string;
  ticketCode: string;
  status: TicketStatus;
  verifiedAt?: string;
  createdAt: string;
}

interface TicketsResponse {
  success: boolean;
  message: string;
  tickets: BackendTicket[];
}

interface EventsResponse {
  success: boolean;
  message: string;
  events: BackendEvent[];
}

interface BackendReminder {
  _id: string;
  event: BackendEvent | null;
  reminderTimes: ("1_hour" | "1_day" | "1_week")[];
  sentReminders: ("1_hour" | "1_day" | "1_week")[];
}

interface RemindersResponse {
  success: boolean;
  message: string;
  reminders: BackendReminder[];
}

function formatReminderTiming(timing: string): string {
  switch (timing) {
    case "1_hour":
      return "1 hour before";
    case "1_day":
      return "1 day before";
    case "1_week":
      return "1 week before";
    default:
      return timing;
  }
}

function formatLocation(city?: string, state?: string): string {
  return [city, state].filter(Boolean).join(", ") || "Location unavailable";
}

function mapTicketEvents(tickets: BackendTicket[]): BookedEvent[] {
  const grouped = new Map<string, BackendTicket[]>();

  tickets.forEach((ticket) => {
    if (!ticket.event) return;

    const eventId = ticket.event._id;
    const existing = grouped.get(eventId) ?? [];
    existing.push(ticket);
    grouped.set(eventId, existing);
  });

  return Array.from(grouped.entries()).map(([id, eventTickets]) => {
    const event = eventTickets[0].event!;
    const statuses = eventTickets.map((ticket) => ticket.status);

    let ticketStatus: TicketStatus = "used";

    if (statuses.includes("confirmed")) {
      ticketStatus = "confirmed";
    } else if (statuses.includes("pending")) {
      ticketStatus = "pending";
    }

    return {
      id,
      title: event.title,
      imageUrl: event.imageUrl ?? "",
      startsAt: event.startDate,
      venue: event.venue,
      city: event.city ?? "",
      state: event.state ?? "",
      ticketStatus,
      ticketCount: eventTickets.length,
    };
  });
}

function mapActivity(tickets: BackendTicket[]): ActivityItem[] {
  return tickets
    .filter((ticket) => ticket.event)
    .map((ticket) => {
      let kind: ActivityKind;

      if (ticket.status === "used") {
        kind = "entry";
      } else if (ticket.status === "pending") {
        kind = "payment";
      } else {
        kind = "purchased";
      }

      const description =
        kind === "entry"
          ? `You attended ${ticket.event!.title}`
          : kind === "payment"
            ? `Payment pending for ${ticket.event!.title}`
            : `You booked ${ticket.event!.title}`;

      return {
        id: ticket._id,
        kind,
        description,
        occurredAt: ticket.verifiedAt ?? ticket.createdAt,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() -
        new Date(a.occurredAt).getTime(),
    )
    .slice(0, 6);
}

function mapReminders(reminders: BackendReminder[]): Reminder[] {
  const now = Date.now();

  return reminders.flatMap((reminder) => {
    const event = reminder.event;

    if (!event || new Date(event.startDate).getTime() <= now) {
      return [];
    }

    const unsentTimings = reminder.reminderTimes.filter(
      (timing) => !reminder.sentReminders.includes(timing),
    );

    if (unsentTimings.length === 0) return [];

    const timing = unsentTimings[0];
    const timeUntilEvent =
      new Date(event.startDate).getTime() - now;

    return [
      {
        id: reminder._id,
        eventId: event._id,
        eventTitle: event.title,
        timing: formatReminderTiming(timing),
        detail: `Your event is at ${event.venue}, ${formatLocation(event.city, event.state)}.`,
        urgent: timeUntilEvent <= 24 * 60 * 60 * 1000,
      },
    ];
  });
}

function mapRecommendedEvents(
  events: BackendEvent[],
  bookedEventIds: Set<string>,
): RecommendedEvent[] {
  const now = Date.now();

  return events
    .filter(
      (event) =>
        !bookedEventIds.has(event._id) &&
        new Date(event.startDate).getTime() > now,
    )
    .slice(0, 4)
    .map((event) => ({
      id: event._id,
      title: event.title,
      imageUrl: event.imageUrl ?? "",
      category: event.category ?? "Other",
      startsAt: event.startDate,
      city: event.city ?? "",
      state: event.state ?? "",
      priceNaira: event.ticketPrice,
    }));
}

function createSummary(
  tickets: BackendTicket[],
  bookedEvents: BookedEvent[],
): SummaryStat[] {
  const confirmedTickets = tickets.filter(
    (ticket) => ticket.status === "confirmed" || ticket.status === "used",
  );

  const pendingTickets = tickets.filter(
    (ticket) => ticket.status === "pending",
  );

  const attendedEventIds = new Set(
    tickets
      .filter((ticket) => ticket.status === "used" && ticket.event)
      .map((ticket) => ticket.event!._id),
  );

  const upcomingCount = bookedEvents.filter(
    (event) =>
      event.ticketStatus === "confirmed" &&
      new Date(event.startsAt).getTime() > Date.now(),
  ).length;

  return [
    {
      key: "upcoming",
      label: "Upcoming events",
      value: upcomingCount,
      hint: "Events you're booked to attend",
    },
    {
      key: "tickets",
      label: "Tickets purchased",
      value: confirmedTickets.length,
      hint: "Confirmed tickets",
    },
    {
      key: "attended",
      label: "Events attended",
      value: attendedEventIds.size,
      hint: "Events with verified entry",
    },
    {
      key: "pending",
      label: "Pending payments",
      value: pendingTickets.length,
      hint: "Payments awaiting confirmation",
    },
  ];
}

export default function EventeeDashboard() {
  const { user, token } = useAuth();

  const [data, setData] = useState<EventeeDashboardData>({
    ...eventeeDashboardPreview,
    profile: {
      firstName: user?.fullName?.trim().split(/\s+/)[0] || "there",
    },
    summary: [],
    upcomingEvents: [],
    activity: [],
    reminders: [],
    recommended: [],
  });

  const [errorMessage, setErrorMessage] = useState("");

  const loadDashboard = useCallback(async () => {
    if (!token) {
      setErrorMessage("Please log in to view your dashboard.");
      return;
    }

    setErrorMessage("");

    const [ticketsResult, remindersResult, eventsResult] =
      await Promise.allSettled([
        apiRequest<TicketsResponse>("/tickets/my", { method: "GET" }, token),
        apiRequest<RemindersResponse>(
          "/reminders/my",
          { method: "GET" },
          token,
        ),
        apiRequest<EventsResponse>("/events", { method: "GET" }),
      ]);

    const tickets =
      ticketsResult.status === "fulfilled" &&
      ticketsResult.value.success &&
      Array.isArray(ticketsResult.value.tickets)
        ? ticketsResult.value.tickets
        : [];

    const reminders =
      remindersResult.status === "fulfilled" &&
      remindersResult.value.success &&
      Array.isArray(remindersResult.value.reminders)
        ? remindersResult.value.reminders
        : [];

    const events =
      eventsResult.status === "fulfilled" &&
      eventsResult.value.success &&
      Array.isArray(eventsResult.value.events)
        ? eventsResult.value.events
        : [];

    const allBookedEvents = mapTicketEvents(tickets);

    const bookedEvents = allBookedEvents.filter(
      (event) =>
        event.ticketStatus !== "used" &&
        new Date(event.startsAt).getTime() > Date.now(),
    );

    const bookedEventIds = new Set(
      tickets
        .filter((ticket) => ticket.event)
        .map((ticket) => ticket.event!._id),
    );

    const hasFailed =
      ticketsResult.status === "rejected" ||
      remindersResult.status === "rejected" ||
      eventsResult.status === "rejected";

    setData({
      profile: {
        firstName: user?.fullName?.trim().split(/\s+/)[0] || "there",
      },
      summary: createSummary(tickets, allBookedEvents),
      upcomingEvents: bookedEvents,
      activity: mapActivity(tickets),
      reminders: mapReminders(reminders),
      recommended: mapRecommendedEvents(events, bookedEventIds),
      quickActions: eventeeDashboardPreview.quickActions,
    });

    if (hasFailed) {
      setErrorMessage(
        "Some dashboard information could not be loaded. Please refresh to try again.",
      );
    }
  }, [token, user?.fullName]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  return (
    <main className="ed">
      <div className="ed-container">
        {errorMessage && (
          <p className="ed-error" role="alert">
            {errorMessage}
          </p>
        )}

        <DashboardHeader firstName={data.profile.firstName} />
        <SummaryCards stats={data.summary} />

        <div className="ed-layout">
          <div className="ed-layout__main">
            <UpcomingEvents events={data.upcomingEvents} />
          </div>
          <aside className="ed-layout__side">
            <RemindersList reminders={data.reminders} />
            <QuickActions actions={data.quickActions} />
          </aside>
        </div>

        <div className="ed-layout ed-layout--lower">
          <ActivityFeed items={data.activity} />
        </div>

        <RecommendedEvents events={data.recommended} />
      </div>
    </main>
  );
}
