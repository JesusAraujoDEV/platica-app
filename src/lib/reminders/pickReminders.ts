import { addDays, parseIsoDate } from "@/lib/dates";
import type { RecurringTransaction } from "@/services/recurring";
import type { SavingsGoal } from "@/services/savingsGoals";

export interface Reminder {
  kind: "fixed" | "goal";
  at: Date;
  name: string;
  amount: number;
  currency: string;
  /** expo-router path opened when the notification is tapped. */
  url: string;
}

const HOUR = 9;
const FIXED_DAYS_BEFORE = 2;
// ponytail: only the next 30 days, at most 40 alarms (iOS caps 64 per app, Android ~500).
// Ceiling: reminders are rebuilt only when the app is opened (Home load / foreground), and each
// recurrence contributes only its current next_date — someone who doesn't open the app for a month
// stops getting reminders. Server push (or a background task) lifts that.
export const HORIZON_DAYS = 30;
export const MAX_REMINDERS = 40;

function nineAm(iso: string): Date {
  const d = parseIsoDate(iso);
  d.setHours(HOUR, 0, 0, 0);
  return d;
}

/**
 * Pure date selection. `fixed` is Home's fixed-payment list (already active expenses);
 * goals are filtered here. Returns future reminders inside the horizon, soonest first, capped.
 */
export function pickReminders(fixed: RecurringTransaction[], goals: SavingsGoal[], now: Date = new Date()): Reminder[] {
  const limit = new Date(now);
  limit.setDate(limit.getDate() + HORIZON_DAYS);
  const fromFixed = fixed.map((r): Reminder => ({
    kind: "fixed", at: nineAm(addDays(r.next_date, -FIXED_DAYS_BEFORE)), name: r.description, amount: r.amount, currency: r.currency, url: "/feature/subscriptions",
  }));
  const fromGoals = goals
    .filter((g) => !g.archived && g.status !== "completed" && g.next_contribution_date && g.installment_amount)
    .map((g): Reminder => ({
      kind: "goal", at: nineAm(g.next_contribution_date ?? ""), name: g.name, amount: g.installment_amount ?? 0, currency: g.currency, url: `/feature/goal/${g.id}`,
    }));
  return [...fromFixed, ...fromGoals]
    .filter((r) => r.at > now && r.at <= limit)
    .sort((a, b) => a.at.getTime() - b.at.getTime())
    .slice(0, MAX_REMINDERS);
}
