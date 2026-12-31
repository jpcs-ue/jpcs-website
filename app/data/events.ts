import { events } from "./content";

/** Splits events into upcoming (soonest first) and past (latest first). */
export function getEvents() {
  // en-CA formats dates as YYYY-MM-DD, so they compare as strings.
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
  }).format(new Date());
  const sorted = [...events.items].sort((a, b) => a.date.localeCompare(b.date));

  return {
    upcoming: sorted.filter((event) => event.date >= today),
    past: sorted.filter((event) => event.date < today).reverse(),
  };
}
