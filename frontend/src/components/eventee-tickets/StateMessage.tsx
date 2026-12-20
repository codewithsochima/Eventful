import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface StateMessageProps {
  icon: LucideIcon;
  title: string;
  text: string;
  tone?: "default" | "danger";
  compact?: boolean;
  role?: "alert";
  action?: ReactNode;
}

export default function StateMessage({
  icon: Icon,
  title,
  text,
  tone = "default",
  compact = false,
  role,
  action,
}: StateMessageProps) {
  return (
    <div
      role={role}
      className={`mt-state mt-state--${tone} ${compact ? "mt-state--compact" : ""}`}
    >
      <span className="mt-state__icon">
        <Icon size={26} aria-hidden="true" />
      </span>
      <h3 className="mt-state__title">{title}</h3>
      <p className="mt-state__text">{text}</p>
      {action}
    </div>
  );
}