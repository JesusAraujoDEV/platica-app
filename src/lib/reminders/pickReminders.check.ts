// Runnable check (no test runner in this repo): npx tsx src/lib/reminders/pickReminders.check.ts
import type { RecurringTransaction } from "@/services/recurring";
import type { SavingsGoal } from "@/services/savingsGoals";
import { MAX_REMINDERS, pickReminders } from "./pickReminders";

function expect(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`pickReminders: ${msg}`);
}

const now = new Date(2026, 11, 1, 10, 0); // 1 Dec 2026, 10:00 local
const fixed = (id: string, next_date: string) => ({ id, next_date, description: id, amount: 150, currency: "USD" }) as RecurringTransaction;
const goal = (id: string, date: string | null, extra: Partial<SavingsGoal> = {}) =>
  ({ id, name: id, next_contribution_date: date, installment_amount: 642.86, currency: "USD", archived: false, status: "on_track", ...extra }) as SavingsGoal;

const out = pickReminders(
  [fixed("rent", "2026-12-10"), fixed("past", "2026-12-02"), fixed("far", "2027-02-01")],
  [goal("car", "2026-12-05"), goal("today", "2026-12-01"), goal("arch", "2026-12-05", { archived: true }), goal("done", "2026-12-05", { status: "completed" }), goal("nodate", null)],
  now,
);

expect(out.map((r) => r.name).join(",") === "car,rent", `got ${out.map((r) => r.name).join(",")}`);
const rent = out[1];
expect(rent.at.getFullYear() === 2026 && rent.at.getMonth() === 11 && rent.at.getDate() === 8 && rent.at.getHours() === 9, "fixed = 2 days before at 09:00 local");
expect(out[0].url === "/feature/goal/car" && rent.url === "/feature/subscriptions", "tap urls");

// A one-time installment (frequency 'once') is just an active row with a next_date: reminded like any fixed payment.
const once = pickReminders([{ ...fixed("cuota", "2026-12-07"), frequency: "once" }], [], now);
expect(once.length === 1 && once[0].at.getDate() === 5 && once[0].at.getHours() === 9, "once = 2 days before at 09:00 local");

const many = pickReminders(Array.from({ length: 60 }, (_, i) => fixed(`f${i}`, "2026-12-20")), [], now);
expect(many.length === MAX_REMINDERS, "capped");

console.log("pickReminders: ok");
