
import { useCallback, useEffect, useState } from "react";
import CreatorDashboardLayout from "../../components/creator-dashboard/CreatorDashboardLayout";
import CreatorOrders from "../../components/creator-orders/CreatorOrders";
import type {
  OrderRecord,
  OrdersStatus,
  PaymentStatus,
} from "../../components/creator-orders/types";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../services/api";

interface CreatorAnalyticsResponse {
  success: boolean;
  message: string;
  paymentDetails: {
    ticketId: string;
    ticketCode: string;
    eventId: string;
    event: string;
    eventDate: string | null;
    eventee: {
      fullName: string;
      email: string;
    } | null;
    amountKobo: number;
    currency: string;
    paymentReference?: string | null;
    paymentStatus: PaymentStatus;
    purchasedAt: string;
    verifiedAt?: string | null;
  }[];
}

export default function CreatorOrdersPage() {
  const { token } = useAuth();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [status, setStatus] = useState<OrdersStatus>("loading");
  const [errorMessage, setErrorMessage] = useState("");

  const loadOrders = useCallback(async () => {
    if (!token) {
      setOrders([]);
      setErrorMessage("Your session has expired. Please log in again.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await apiRequest<CreatorAnalyticsResponse>(
        "/analytics/creator",
        {},
        token,
      );

      const mappedOrders: OrderRecord[] = response.paymentDetails.map(
        (payment) => ({
          id: String(payment.ticketId),
          attendeeName: payment.eventee?.fullName || "Unknown attendee",
          attendeeEmail: payment.eventee?.email || "Not available",
          eventId: String(payment.eventId),
          eventName: payment.event,
          eventDate: payment.eventDate,
          ticketId: String(payment.ticketId),
          ticketCode: payment.ticketCode || "Not available",
          amountKobo: payment.amountKobo,
          currency: payment.currency,
          paymentReference: payment.paymentReference ?? null,
          status: payment.paymentStatus,
          purchasedAt: payment.purchasedAt,
          verifiedAt: payment.verifiedAt ?? null,
        }),
      );

      setOrders(mappedOrders);
      setStatus("ready");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load your orders. Please try again.",
      );
      setStatus("error");
    }
  }, [token]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  return (
    <CreatorDashboardLayout
      pageTitle="Attendees & Orders"
      activeHref="/creator/orders"
    >
      <CreatorOrders
        status={status}
        orders={orders}
        errorMessage={errorMessage}
        onRetry={loadOrders}
      />
    </CreatorDashboardLayout>
  );
}
