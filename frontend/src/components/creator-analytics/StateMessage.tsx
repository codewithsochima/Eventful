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
      className={`ca-state ca-state--${tone} ${compact ? "ca-state--compact" : ""}`}
    >
      <span className="ca-state__icon">
        <Icon size={compact ? 22 : 26} aria-hidden="true" />
      </span>
      <h3 className="ca-state__title">{title}</h3>
      <p className="ca-state__text">{text}</p>
      {action}
    </div>
  );
}