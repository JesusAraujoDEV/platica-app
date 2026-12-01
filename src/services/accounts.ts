import { apiClient } from "./api";

export interface Account {
  id: string;
  name: string;
  type: string;
  currency: string;
  balance: number;
  allowNegativeBalance: boolean;
}

/** currency is restricted server-side to VES/USD (see account_schema.js); EUR is not a valid account currency. */
export type AccountCurrency = "USD" | "VES";

export interface CreateAccountPayload {
  name: string;
  type: string;
  currency: AccountCurrency;
  balance: number;
}

// type + balance are immutable post-creation here: the deployed updateAccountSchema
// has no `type` field at all, and wallets-frontend never sends balance on PATCH —
// balance changes go through a transaction/adjustment instead. Mirror that, don't send either.
export interface UpdateAccountPayload {
  name?: string;
  currency?: AccountCurrency;
}

function mapAccount(item: Record<string, unknown>): Account {
  return {
    id: String(item.id ?? ""),
    name: String(item.name ?? ""),
    type: String(item.type ?? ""),
    currency: String(item.currency ?? "USD"),
    balance: Number(item.balance ?? 0),
    allowNegativeBalance: item.allowNegativeBalance === true,
  };
}

export async function fetchAccounts(): Promise<Account[]> {
  const response = await apiClient<Record<string, unknown>[]>("accounts");
  return (response || []).map(mapAccount);
}

export async function createAccount(payload: CreateAccountPayload): Promise<Account> {
  return mapAccount(await apiClient("accounts", { method: "POST", body: payload }));
}

export async function updateAccount(id: string, payload: UpdateAccountPayload): Promise<Account> {
  return mapAccount(await apiClient(`accounts?id=${encodeURIComponent(id)}`, { method: "PATCH", body: payload }));
}

export async function removeAccount(id: string): Promise<void> {
  await apiClient(`accounts?id=${encodeURIComponent(id)}`, { method: "DELETE" });
}
