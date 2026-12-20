
import type {
  EventOption,
  OrderFiltersState,
  OrderRecord,
  OrderSummary,
  PaymentStatus,
} from "./types";

export const DEFAULT_FILTERS: OrderFiltersState = {
  search: "",
  eventId: "all",
  status: "all",
};

export const STATUS_LABEL: Record<PaymentStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  used: "Used",
};

export const STATUS_NOTE: Record<PaymentStatus, string> = {
  pending: "Payment has not been confirmed yet.",
  confirmed: "Payment has been verified. The ticket has not been used yet.",
  used: "This ticket has been used for attendance verification.",
};

export const TICKET_STATUS_LABEL: Record<PaymentStatus, string> = {
  pending: "Not yet valid",
  confirmed: "Valid",
  used: "Used",
};

export function formatNaira(amountKobo: number): string {
  return `₦${(amountKobo / 100).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(value: string): string {
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  const date = dateOnlyMatch
    ? new Date(
        Number(dateOnlyMatch[1]),
        Number(dateOnlyMatch[2]) - 1,
        Number(dateOnlyMatch[3]),
      )
    : new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  });
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function getEventOptions(orders: OrderRecord[]): EventOption[] {
  const seen = new Map<string, string>();

  orders.forEach((order) => {
    if (!seen.has(order.eventId)) {
      seen.set(order.eventId, order.eventName);
    }
  });

  return Array.from(seen, ([id, name]) => ({ id, name })).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function countActiveFilters(filters: OrderFiltersState): number {
  return (
    (filters.search.trim() ? 1 : 0) +
    (filters.eventId !== "all" ? 1 : 0) +
    (filters.status !== "all" ? 1 : 0)
  );
}

export function filterOrders(
  orders: OrderRecord[],
  filters: OrderFiltersState,
): OrderRecord[] {
  const query = filters.search.trim().toLowerCase();

  return orders.filter((order) => {
    if (filters.eventId !== "all" && order.eventId !== filters.eventId) {
      return false;
    }

    if (filters.status !== "all" && order.status !== filters.status) {
      return false;
    }

    if (!query) return true;

    return (
      order.attendeeName.toLowerCase().includes(query) ||
      order.attendeeEmail.toLowerCase().includes(query) ||
      order.eventName.toLowerCase().includes(query) ||
      order.ticketId.toLowerCase().includes(query) ||
      order.ticketCode.toLowerCase().includes(query) ||
      (order.paymentReference ?? "").toLowerCase().includes(query)
    );
  });
}

export function getSummary(orders: OrderRecord[]): OrderSummary {
  const paidOrders = orders.filter((order) => order.status !== "pending");

  return {
    totalOrders: orders.length,
    ticketsSold: paidOrders.length,
    confirmedPayments: orders.filter(
      (order) => order.status === "confirmed",
    ).length,
    pendingPayments: orders.filter(
      (order) => order.status === "pending",
    ).length,
  };
}
