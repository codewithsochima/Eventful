import { Briefcase, Mic, Music, Palette, Trophy, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { EventCategory } from "./types";

const ICONS: Record<EventCategory, LucideIcon> = {
  conference: Briefcase,
  music: Music,
  food: Utensils,
  art: Palette,
  comedy: Mic,
  sports: Trophy,
};

export default function EventThumb({
  category,
  iconSize = 36,
}: {
  category: EventCategory;
  iconSize?: number;
}) {
  const Icon = ICONS[category];
  return (
    <span className={`mt-thumb mt-thumb--${category}`} aria-hidden="true">
      <Icon size={iconSize} />
    </span>
  );
}