import {
  BriefcaseBusiness,
  Disc3,
  Drama,
  Ellipsis,
  Gamepad2,
  Gift,
  Mic,
  UtensilsCrossed,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { EventCategory } from "../types";

export interface CategoryOption {
  name: EventCategory;
  label: string;
  icon: LucideIcon;
}

export interface Destination {
  name: string;
  image?: string;
}

export type WhenFilter = "" | "today" | "weekend" | "free";

export const categories: CategoryOption[] = [
  { name: "Music", label: "Music", icon: Mic },
  { name: "Nightlife", label: "Nightlife", icon: Disc3 },
  { name: "Arts", label: "Performing & Visual Arts", icon: Drama },
  { name: "Holidays", label: "Holidays", icon: Gift },
  { name: "Hobbies", label: "Hobbies", icon: Gamepad2 },
  { name: "Business", label: "Business", icon: BriefcaseBusiness },
  { name: "Food & Drink", label: "Food & Drink", icon: UtensilsCrossed },
  { name: "Other", label: "Other", icon: Ellipsis },
];

export const whenOptions: { value: WhenFilter; label: string }[] = [
  { value: "", label: "All" },
  { value: "today", label: "Today" },
  { value: "weekend", label: "This weekend" },
  { value: "free", label: "Free" },
];

export const mainCities = [
  "Port Harcourt",
  "Lagos",
  "Abuja",
  "Owerri",
  "Enugu",
];

export const destinations: Destination[] = [
  {
    name: "Port Harcourt",
    image:
      "https://emdroccharter.com/images/destinations/dest-portharcourt.jpg",
  },
  {
    name: "Lagos",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos_skyline.jpg?width=1200",
  },
  {
    name: "Abuja",
    image: "https://emdroccharter.com/images/destinations/dest-abuja.jpg",
  },
  {
    name: "Owerri",
    image: "https://miro.medium.com/1%2A50ZZO6Eh9Q3UqHNcKM3Aag.jpeg",
  },
  {
    name: "Enugu",
    image:
      "https://images.trvl-media.com/place/1150/877d80eb-d4e9-42e1-90a9-a8c5ef880ed2.jpg",
  },
  {
    name: "Ibadan",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view_of_Ibadan_City.jpg?width=1200",
  },
  {
    name: "Benin City",
    image:
      "https://buzznigeria.com/wp-content/uploads/2021/09/Benin-City-e1632162564521.jpg",
  },
  {
    name: "Calabar",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/dd/c6/5e/monorail-link-bridge.jpg?h=1100&s=1&w=1100",
  },
  {
    name: "Uyo",
    image:
      "https://images.hive.blog/DQmde5RfWAF8ScQLVAe485CvG3i8YAj4dVNq2rxNmVr1vSE/image.png",
  },
  {
    name: "Kano",
    image:
      "https://i.pinimg.com/736x/f5/e3/9e/f5e39ea640e2c112728612e2b747326d.jpg",
  },
];

export const popularCities = [
  "Abeokuta",
  "Asaba",
  "Aba",
  "Awka",
  "Jos",
  "Kaduna",
  "Onitsha",
  "Warri",
];

export const states = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Federal Capital Territory",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];
