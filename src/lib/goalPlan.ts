// Local preview of a savings goal's installment, mirroring the backend schedule rules
// (wallets-backend docs/stories/savings-goals/001): weekly = every 7 days from start,
// twice_monthly = days 1 and 15, monthly = start's day-of-month clamped to month end.
// The backend stays authoritative; this only feeds the "you'd save X per period" preview.
import { addDays, parseIsoDate, toIsoDate } from "./dates";

export type GoalFrequency = "weekly" | "twice_monthly" | "monthly";

const WEEK = 7;
const MID_MONTH = 15;
const MAX_PERIODS = 1000;

function nextMonthly(iso: string, anchorDay: number): string {
  const d = parseIsoDate(iso);
  const last = new Date(d.getFullYear(), d.getMonth() + 2, 0).getDate();
  return toIsoDate(new Date(d.getFullYear(), d.getMonth() + 1, Math.min(anchorDay, last)));
}

function nextTwiceMonthly(iso: string): string {
  const d = parseIsoDate(iso);
  if (d.getDate() < MID_MONTH) return toIsoDate(new Date(d.getFullYear(), d.getMonth(), MID_MONTH));
  return toIsoDate(new Date(d.getFullYear(), d.getMonth() + 1, 1));
}

function firstDate(start: string, frequency: GoalFrequency): string {
  if (frequency !== "twice_monthly") return start;
  const day = parseIsoDate(start).getDate();
  return day === 1 || day === MID_MONTH ? start : nextTwiceMonthly(start);
}

function step(iso: string, frequency: GoalFrequency, anchorDay: number): string {
  if (frequency === "weekly") return addDays(iso, WEEK);
  if (frequency === "monthly") return nextMonthly(iso, anchorDay);
  return nextTwiceMonthly(iso);
}

/** Schedule dates from start (inclusive) to target (inclusive); at least 1 when target is not past. */
export function countPeriods(start: string, target: string, frequency: GoalFrequency): number {
  if (target < start) return 0;
  const anchorDay = parseIsoDate(start).getDate();
  let count = 0;
  for (let d = firstDate(start, frequency); d <= target && count < MAX_PERIODS; d = step(d, frequency, anchorDay)) count += 1;
  return Math.max(count, 1);
}

/** Per-period amount rounded up to cents, or null when nothing can be scheduled. */
export function installment(remaining: number, periods: number): number | null {
  if (periods <= 0 || remaining <= 0) return null;
  return Math.ceil((remaining / periods) * 100 - 1e-9) / 100;
}
