const LOCALE = "en-NG";

export const formatEventDate = (iso: string): string =>
  new Intl.DateTimeFormat(LOCALE, { weekday: "short", day: "numeric", month: "short" }).format(new Date(iso));

export const formatEventTime = (iso: string): string =>
  new Intl.DateTimeFormat(LOCALE, { hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(iso));

export const formatShortDate = (iso: string): string =>
  new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

export const formatNaira = (amount: number | null): string =>
  amount === null ? "Free" : `₦${amount.toLocaleString(LOCALE)}`;

export const greetingFor = (date: Date = new Date()): string => {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};