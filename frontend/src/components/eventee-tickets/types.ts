export type TicketStatus = "pending" | "confirmed" | "used";

export type TicketFilter = "all" | "upcoming" | "pending" | "used";

export type TicketsViewStatus = "loading" | "error" | "ready";

export type EventCategory =
  | "conference"
  | "music"
  | "food"
  | "art"
  | "comedy"
  | "sports";

export interface TicketRecord {
  id: string;
  eventTitle: string;
  category: EventCategory;
  eventDate: string;
  eventTime: string;
  venue: string;
  city: string;
  state: string;
  imageUrl?: string;
  ticketCode: string;
  qrCode?: string | null;
  purchasedAt: string;
  price: number;
  currency: string;
  status: TicketStatus;
  usedAt: string | null;
}

export interface TicketSummary {
  total: number;
  confirmed: number;
  pending: number;
  used: number;
  upcoming: number;
  eventCount: number;
}