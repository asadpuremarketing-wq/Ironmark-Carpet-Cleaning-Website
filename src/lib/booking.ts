import { packages } from "@/content/pricing";

/**
 * Booking rules.
 *
 * mode "request": the customer proposes a date and time of day; nothing is
 * confirmed until the business replies. This is the launch setting.
 *
 * To offer exact start times, fill in `hours`, set `slotsEnabled: true` and give
 * packages a `durationMinutes` in content/pricing.ts. The form then shows real
 * openings from computeSlots(), allowing for duration, travel time and anything
 * in `blockedIntervals`. Submissions are still requests until a live calendar
 * feeds `blockedIntervals` (see README, "Online scheduling").
 */
export const bookingConfig = {
  mode: "request" as const,
  timeZone: "America/Toronto",
  minLeadDays: 1,
  maxAdvanceDays: 90,
  /** 0 = Sunday ... 6 = Saturday */
  closedWeekdays: [] as number[],
  /** ISO dates, e.g. "2027-01-01" */
  blockedDates: [] as string[],

  slotsEnabled: false,
  /** "HH:MM" working hours per weekday. Days without an entry have no slots. */
  hours: {} as Partial<Record<number, { start: string; end: string }>>,
  slotIntervalMinutes: 30,
  travelBufferMinutes: 45,
  defaultDurationMinutes: 120,
  blockedIntervals: [] as { date: string; start: string; end: string }[],
};

export const timeOfDayOptions = [
  { value: "flexible", label: "I'm flexible" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening, if available" },
];

type Config = typeof bookingConfig;

export function todayInToronto(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: bookingConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const weekday = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();

export function dateWindow(today = todayInToronto(), config: Config = bookingConfig) {
  return { min: addDays(today, config.minLeadDays), max: addDays(today, config.maxAdvanceDays) };
}

/** Returns an error message, or null when the date can be requested. */
export function checkDate(iso: string, today = todayInToronto(), config: Config = bookingConfig): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "Choose a valid date.";
  const parsed = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== iso) return "Choose a valid date.";
  const { min, max } = dateWindow(today, config);
  if (iso < min) return "Choose a date from tomorrow onward. For same-day requests, please call.";
  if (iso > max) return `Choose a date within the next ${config.maxAdvanceDays} days.`;
  if (config.closedWeekdays.includes(weekday(iso)) || config.blockedDates.includes(iso)) {
    return "We are not available that day. Please choose another date.";
  }
  return null;
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toTime = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

/** Openings where the whole job fits, with a travel buffer either side of existing work. */
export function computeSlots(date: string, durationMinutes: number, config: Config = bookingConfig, today = todayInToronto()): string[] {
  if (!config.slotsEnabled || checkDate(date, today, config)) return [];
  const hours = config.hours[weekday(date)];
  if (!hours) return [];
  const busy = config.blockedIntervals
    .filter((b) => b.date === date)
    .map((b) => ({ start: toMin(b.start) - config.travelBufferMinutes, end: toMin(b.end) + config.travelBufferMinutes }));
  const slots: string[] = [];
  for (let t = toMin(hours.start); t + durationMinutes <= toMin(hours.end); t += config.slotIntervalMinutes) {
    if (!busy.some((b) => t < b.end && t + durationMinutes > b.start)) slots.push(toTime(t));
  }
  return slots;
}

/** Sum of configured package durations for the chosen services, or the default. */
export function estimateDuration(serviceSlugs: string[]): number {
  const known = packages
    .filter((p) => p.services.length === 1 && serviceSlugs.includes(p.services[0]) && p.durationMinutes)
    .reduce((sum, p) => sum + (p.durationMinutes ?? 0), 0);
  return known || bookingConfig.defaultDurationMinutes;
}
