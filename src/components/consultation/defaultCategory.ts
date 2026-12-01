import type { Category } from "@/services/categories";

const CONSULTATION = /consulta|session|sitzung/i;

/** Income category named like "Consulta", else the first income category, else null. */
export function defaultCategory(categories: Category[]): string | null {
  const income = categories.filter((c) => c.type === "income" && !c.isSystem);
  return (income.find((c) => CONSULTATION.test(c.name)) ?? income[0])?.id ?? null;
}
