import { CheckCircle2, Clock, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TicketStatus } from "./types";
import { STATUS_LABEL } from "./utils";

const ICONS: Record<TicketStatus, LucideIcon> = {
  pending: Clock,
  confirmed: CheckCircle2,
  used: UserCheck,
};

export default function StatusBadge({ status }: { status: TicketStatus }) {
  const Icon = ICONS[status];
  return (
    <span className={`mt-badge mt-badge--${status}`}>
      <Icon size={13} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}