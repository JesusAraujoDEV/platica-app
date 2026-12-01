import { fetchAccounts, type Account } from "./accounts";
import { fetchCategories, type Category } from "./categories";
import { fetchRecurringTransactions, type RecurringTransaction } from "./recurring";
import { fetchSavingsGoals, type SavingsGoal } from "./savingsGoals";
import { fetchGlobalBalance, type GlobalBalance } from "./summary";
import { addDays, today } from "@/lib/dates";

export interface HomeData {
  accounts: Account[];
  categories: Category[];
  /** Sum of account balances per account currency, e.g. { VES: 80000, USD: 120 }. */
  balances: Record<string, number>;
  month: GlobalBalance;
  upcoming: RecurringTransaction[];
  /** Every active fixed payment (expense recurrence with a next date), soonest first — feeds local reminders. */
  fixed: RecurringTransaction[];
  /** null when the savings-goals endpoint is unavailable (section shows a notice instead of failing Home). */
  goals: SavingsGoal[] | null;
  goalsError: string | null;
}

const UPCOMING_DAYS = 30;
const UPCOMING_MAX = 5;

function monthKey(): string {
  return today().slice(0, 7);
}

function sumByCurrency(accounts: Account[]): Record<string, number> {
  return accounts.reduce<Record<string, number>>((acc, a) => ({ ...acc, [a.currency]: (acc[a.currency] ?? 0) + a.balance }), {});
}

function fixedPayments(items: RecurringTransaction[]): RecurringTransaction[] {
  return items
    .filter((r) => r.is_active && r.type === "expense" && r.next_date)
    .sort((a, b) => a.next_date.localeCompare(b.next_date));
}

function upcomingFixed(fixed: RecurringTransaction[]): RecurringTransaction[] {
  const limit = addDays(today(), UPCOMING_DAYS);
  return fixed.filter((r) => r.next_date <= limit).slice(0, UPCOMING_MAX);
}

/** Home aggregate: balances per currency, this month's income/expense, fixed payments due soon, goals. */
export async function loadHome(): Promise<HomeData> {
  const goalsCall = fetchSavingsGoals().then(
    (goals) => ({ goals, goalsError: null }),
    (e: unknown) => ({ goals: null, goalsError: e instanceof Error ? e.message : String(e) }),
  );
  const [accounts, categories, month, recurring, goalsResult] = await Promise.all([
    fetchAccounts(), fetchCategories(), fetchGlobalBalance({ month: monthKey() }), fetchRecurringTransactions(), goalsCall,
  ]);
  const fixed = fixedPayments(recurring);
  return { accounts, categories, balances: sumByCurrency(accounts), month, upcoming: upcomingFixed(fixed), fixed, ...goalsResult };
}
