import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import CreatorHeader from "./CreatorHeader";
import CreatorSidebar from "./CreatorSidebar";
import "./creatorDashboard.css";

interface CreatorDashboardLayoutProps {
  pageTitle: string;
  activeHref: string;
  children: ReactNode;
}

export default function CreatorDashboardLayout({
  pageTitle,
  activeHref,
  children,
}: CreatorDashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSidebarOpen]);

  return (
    <div className="cd-root">
      <CreatorHeader
        pageTitle={pageTitle}
        isMenuOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen((open) => !open)}
      />
      <CreatorSidebar
        activeHref={activeHref}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="cd-main">
        <div className="cd-container">{children}</div>
      </main>
    </div>
  );
}