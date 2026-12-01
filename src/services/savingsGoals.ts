import { apiClient } from "./api";
import type { GoalFrequency } from "@/lib/goalPlan";

export type GoalStatus = "completed" | "on_track" | "behind" | "overdue";

export interface SavingsContribution {
  id: string;
  amount: number;
  date: string;
  note: string | null;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target_amount: number;
  currency: string;
  target_date: string;
  frequency: GoalFrequency;
  start_date: string;
  icon: string | null;
  color: string | null;
  archived: boolean;
  saved_amount: number;
  remaining_amount: number;
  progress: number;
  periods_remaining: number;
  installment_amount: number | null;
  next_contribution_date: string | null;
  expected_saved_amount: number;
  status: GoalStatus;
  /** Only present on GET /savings-goals/:id. */
  contributions: SavingsContribution[];
}

export interface SavingsGoalPayload {
  name: string;
  target_amount: number;
  currency: string;
  target_date: string;
  frequency: GoalFrequency;
  start_date?: string;
  icon?: string | null;
  color?: string | null;
  archived?: boolean;
}

export interface ContributionPayload {
  amount: number;
  date: string;
  note?: string;
}

type Row = Record<string, unknown>;

// { success, message, data } envelope (same as /debts); tolerate a bare body too.
function unwrap<T>(res: T | { data?: T }): T {
  return res && typeof res === "object" && "data" in res ? (res as { data: T }).data : (res as T);
}

// Contract is snake_case; camelCase fallback only guards against a serializer change.
const pick = (r: Row, snake: string, camel: string) => r[snake] ?? r[camel];
const num = (v: unknown) => Number(v ?? 0);
const str = (v: unknown) => (v == null ? null : String(v));

function mapContribution(c: Row): SavingsContribution {
  return { id: String(c.id ?? ""), amount: num(c.amount), date: String(c.date ?? ""), note: str(c.note) };
}

function mapGoal(r: Row): SavingsGoal {
  const installmentRaw = pick(r, "installment_amount", "installmentAmount");
  return {
    id: String(r.id ?? ""),
    name: String(r.name ?? ""),
    target_amount: num(pick(r, "target_amount", "targetAmount")),
    currency: String(r.currency ?? "USD"),
    target_date: String(pick(r, "target_date", "targetDate") ?? ""),
    frequency: (r.frequency as GoalFrequency | undefined) ?? "monthly",
    start_date: String(pick(r, "start_date", "startDate") ?? ""),
    icon: str(r.icon),
    color: str(r.color),
    archived: Boolean(r.archived),
    saved_amount: num(pick(r, "saved_amount", "savedAmount")),
    remaining_amount: num(pick(r, "remaining_amount", "remainingAmount")),
    progress: num(r.progress),
    periods_remaining: num(pick(r, "periods_remaining", "periodsRemaining")),
    installment_amount: installmentRaw == null ? null : num(installmentRaw),
    next_contribution_date: str(pick(r, "next_contribution_date", "nextContributionDate")),
    expected_saved_amount: num(pick(r, "expected_saved_amount", "expectedSavedAmount")),
    status: (r.status as GoalStatus) ?? "on_track",
    contributions: Array.isArray(r.contributions) ? (r.contributions as Row[]).map(mapContribution) : [],
  };
}

const path = (id: string) => `savings-goals/${encodeURIComponent(id)}`;

export async function fetchSavingsGoals(): Promise<SavingsGoal[]> {
  const res = unwrap(await apiClient<Row[] | { data?: Row[] }>("savings-goals"));
  return (Array.isArray(res) ? res : []).map(mapGoal);
}

export async function fetchSavingsGoal(id: string): Promise<SavingsGoal> {
  return mapGoal(unwrap(await apiClient<Row | { data?: Row }>(path(id))) as Row);
}

export async function createSavingsGoal(payload: SavingsGoalPayload): Promise<SavingsGoal> {
  return mapGoal(unwrap(await apiClient<Row>("savings-goals", { method: "POST", body: payload })));
}

export async function updateSavingsGoal(id: string, payload: Partial<SavingsGoalPayload>): Promise<SavingsGoal> {
  return mapGoal(unwrap(await apiClient<Row>(path(id), { method: "PUT", body: payload })));
}

export async function deleteSavingsGoal(id: string): Promise<void> {
  await apiClient(path(id), { method: "DELETE" });
}

export interface ContributionResult {
  contribution: SavingsContribution;
  goal: SavingsGoal;
}

/** 201 → data = { contribution, goal } (goal recalculated). */
export async function addContribution(goalId: string, payload: ContributionPayload): Promise<ContributionResult> {
  const res = unwrap(await apiClient<{ contribution: Row; goal: Row }>(`${path(goalId)}/contributions`, { method: "POST", body: payload }));
  return { contribution: mapContribution(res.contribution), goal: mapGoal(res.goal) };
}

/** data = { goal } (recalculated). */
export async function deleteContribution(goalId: string, contributionId: string): Promise<SavingsGoal> {
  const res = unwrap(await apiClient<{ goal: Row }>(`${path(goalId)}/contributions/${encodeURIComponent(contributionId)}`, { method: "DELETE" }));
  return mapGoal(res.goal);
}
