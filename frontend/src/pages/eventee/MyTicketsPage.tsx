import { useCallback, useEffect, useState } from "react";
import MyTickets from "../../components/eventee-tickets/MyTickets";
import type {
  EventCategory,
  TicketRecord,
  TicketStatus,
  TicketsViewStatus,
} from "../../components/eventee-tickets/types";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../services/api";

interface BackendEvent {
  _id: string;
  title: string;
  category?: string;
  venue: string;
  city?: string;
  state?: string;
  imageUrl?: string;
  startDate: string;
}

interface BackendTicket {
  _id: string;
  event: BackendEvent | null;
  amount: number;
  currency: string;
  ticketCode: string;
  qrCode?: string;
  status: TicketStatus;
  verifiedAt?: string;
  createdAt: string;
}

interface MyTicketsResponse {
  success: boolean;
  message: string;
  count: number;
  tickets: BackendTicket[];
}

function mapCategory(category?: string): EventCategory {
  switch (category?.toLowerCase()) {
    case "music":
      return "music";
    case "food":
    case "food & drink":
      return "food";
    case "art":
    case "arts":
      return "art";
    case "comedy":
      return "comedy";
    case "sports":
      return "sports";
    case "conference":
    case "business":
      return "conference";
    default:
      return "conference";
  }
}

function mapTicket(ticket: BackendTicket): TicketRecord {
  const event = ticket.event;
  const eventDate = event?.startDate ?? "";

  return {
    id: ticket._id,
    eventTitle: event?.title ?? "Event unavailable",
    category: mapCategory(event?.category),
    eventDate,
    eventTime: eventDate
      ? new Intl.DateTimeFormat("en-NG", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Africa/Lagos",
        }).format(new Date(eventDate))
      : "Time unavailable",
    venue: event?.venue ?? "Venue unavailable",
    city: event?.city ?? "",
    state: event?.state ?? "",
    imageUrl: event?.imageUrl,
    ticketCode: ticket.ticketCode,
    qrCode: ticket.qrCode ?? null,
    purchasedAt: ticket.createdAt,
    price: ticket.amount / 100,
    currency: ticket.currency || "NGN",
    status: ticket.status,
    usedAt: ticket.verifiedAt ?? null,
  };
}

export default function MyTicketsPage() {
  const { token } = useAuth();

  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [status, setStatus] = useState<TicketsViewStatus>("loading");
  const [errorMessage, setErrorMessage] = useState("");

  const loadTickets = useCallback(async () => {
    if (!token) {
      setTickets([]);
      setErrorMessage("Please log in to view your tickets.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await apiRequest<MyTicketsResponse>(
        "/tickets/my",
        { method: "GET" },
        token,
      );

      if (!response.success || !Array.isArray(response.tickets)) {
        throw new Error(response.message || "Unable to load your tickets.");
      }

      setTickets(response.tickets.map(mapTicket));
      setStatus("ready");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading your tickets.",
      );
      setStatus("error");
    }
  }, [token]);

  useEffect(() => {
    void loadTickets();
  }, [loadTickets]);

  return (
    <div className="mt-page">
      {errorMessage && status === "error" && (
        <p className="mt-notice mt-notice--pending" role="alert">
          {errorMessage}
        </p>
      )}

      <MyTickets
        status={status}
        tickets={tickets}
        onRetry={loadTickets}
      />
    </div>
  );
}