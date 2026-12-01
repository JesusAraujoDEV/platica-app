import { useState } from "react";
import { isIsoDate, today } from "@/lib/dates";
import { parseAmount } from "@/lib/parseAmount";
import type { Account } from "@/services/accounts";
import { createChargeLines, type ChargeLine, type ChargeResult } from "@/services/consultation";
import type { MoneyCurrency } from "@/services/transactions";

export interface DraftLine {
  key: string;
  amount: string;
  accountId: string | null;
}

let seq = 0;
const blankLine = (accountId: string | null = null): DraftLine => ({ key: `l${(seq += 1)}`, amount: "", accountId });

/** Error i18n key for the first invalid input, or null when the draft can be sent. */
function validate(lines: DraftLine[], date: string, categoryId: string | null): string | null {
  if (!categoryId) return "charge.errCategory";
  if (!isIsoDate(date)) return "charge.errDate";
  if (lines.some((l) => !(parseAmount(l.amount) > 0))) return "charge.errAmount";
  if (lines.some((l) => !l.accountId)) return "charge.errAccount";
  return null;
}

function toChargeLine(l: DraftLine, accounts: Account[]): ChargeLine {
  const account = accounts.find((a) => a.id === l.accountId);
  return { key: l.key, amount: parseAmount(l.amount), accountId: String(l.accountId), currency: (account?.currency ?? "USD") as MoneyCurrency };
}

/** State + sequential submit for the "Cobro de consulta" sheet. Saved lines leave the draft; failed ones stay to retry. */
export function useChargeForm(accounts: Account[]) {
  const [lines, setLines] = useState<DraftLine[]>(() => [blankLine(accounts[0]?.id ?? null)]);
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const updateLine = (key: string, patch: Partial<DraftLine>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const addLine = () => setLines((ls) => [...ls, blankLine()]);
  const removeLine = (key: string) => setLines((ls) => (ls.length > 1 ? ls.filter((l) => l.key !== key) : ls));
  const reset = () => { setLines([blankLine(accounts[0]?.id ?? null)]); setDate(today()); setNote(""); };

  async function submit(categoryId: string | null, fallbackDescription: string): Promise<ChargeResult | string> {
    const error = validate(lines, date, categoryId);
    if (error) return error;
    setBusy(true);
    try {
      const common = { date, categoryId: String(categoryId), description: note.trim() || fallbackDescription };
      const result = await createChargeLines(lines.map((l) => toChargeLine(l, accounts)), common);
      const savedKeys = new Set(result.saved.map((s) => s.key));
      setLines((ls) => ls.filter((l) => !savedKeys.has(l.key)));
      return result;
    } finally {
      setBusy(false);
    }
  }

  return { lines, date, setDate, note, setNote, busy, updateLine, addLine, removeLine, reset, submit };
}
