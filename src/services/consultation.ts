import { createTransaction, type MoneyCurrency } from "./transactions";

/** One payment received for a consultation, e.g. 80.000 Bs cash or 20 $ Zelle. */
export interface ChargeLine {
  key: string;
  amount: number;
  accountId: string;
  currency: MoneyCurrency;
}

export interface ChargeCommon {
  date: string;
  description: string;
  categoryId: string;
}

export interface ChargeFailure {
  line: ChargeLine;
  message: string;
}

export interface ChargeResult {
  saved: ChargeLine[];
  failed: ChargeFailure[];
}

// ponytail: no batch endpoint — one POST /transactions per line, sequential so the
// result maps 1:1 to lines and a failure never hides which payment was not recorded.
// Upgrade path: a backend batch endpoint with all-or-nothing semantics.
export async function createChargeLines(lines: ChargeLine[], common: ChargeCommon): Promise<ChargeResult> {
  const result: ChargeResult = { saved: [], failed: [] };
  for (const line of lines) {
    try {
      await createTransaction({
        description: common.description,
        amount: line.amount,
        currency: line.currency,
        date: common.date,
        categoryId: Number(common.categoryId),
        accountId: Number(line.accountId),
      });
      result.saved.push(line);
    } catch (e) {
      result.failed.push({ line, message: e instanceof Error ? e.message : String(e) });
    }
  }
  return result;
}
