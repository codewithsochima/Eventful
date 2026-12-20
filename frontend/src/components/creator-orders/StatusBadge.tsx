import { CheckCircle2, Clock, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PaymentStatus } from "./types";
import { STATUS_LABEL } from "./utils";

const ICONS: Record<PaymentStatus, LucideIcon> = {
  pending: Clock,
  confirmed: CheckCircle2,
  used: UserCheck,
};

export default function StatusBadge({ status }: { status: PaymentStatus }) {
  const Icon = ICONS[status];
  return (
    <span className={`co-badge co-badge--${status}`}>
      <Icon size={13} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}