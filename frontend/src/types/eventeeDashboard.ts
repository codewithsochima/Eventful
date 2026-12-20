export type TicketStatus = "confirmed" | "pending" | "used";
export type ActivityKind = "purchased" | "payment" | "entry" | "reminder";
export type SummaryKey = "upcoming" | "tickets" | "attended" | "pending";

export interface EventeeProfile {
  firstName: string;
}

export interface SummaryStat {
  key: SummaryKey;
  label: string;
  value: number;
  hint: string;
}

export interface BookedEvent {
  id: string;
  title: string;
  imageUrl: string;
  startsAt: string; // ISO 8601
  venue: string;
  city: string;
  state: string;
  ticketStatus: TicketStatus;
  ticketCount: number;
}

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  description: string;
  occurredAt: string; // ISO 8601
}

export interface Reminder {
  id: string;
  eventId: string;
  eventTitle: string;
  timing: string;
  detail: string;
  urgent: boolean;
}

export interface RecommendedEvent {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  startsAt: string;
  city: string;
  state: string;
  priceNaira: number | null; // null = free
}

export interface QuickActionLink {
  id: string;
  label: string;
  description: string;
  to: string;
  icon: "compass" | "ticket" | "map-pin";
}

export interface EventeeDashboardData {
  profile: EventeeProfile;
  summary: SummaryStat[];
  upcomingEvents: BookedEvent[];
  activity: ActivityItem[];
  reminders: Reminder[];
  recommended: RecommendedEvent[];
  quickActions: QuickActionLink[];
}