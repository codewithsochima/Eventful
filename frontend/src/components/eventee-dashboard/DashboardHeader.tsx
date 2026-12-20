import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { greetingFor } from "./formatters";

interface DashboardHeaderProps {
  firstName: string;
}

export default function DashboardHeader({ firstName }: DashboardHeaderProps) {
  return (
    <header className="ed-header">
      <div>
        <h1 className="ed-header__title">
          {greetingFor()}, {firstName}
        </h1>
        <p className="ed-header__sub">Here's what's happening with your events.</p>
      </div>
      <Link to="/" className="ed-btn ed-btn--primary">
        <Compass size={18} aria-hidden="true" />
        Discover Events
      </Link>
    </header>
  );
}