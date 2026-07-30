# 2026-07-30 — Accounts CRUD (create/edit/delete)

## What changed
`AccountsScreen.tsx` rewritten from view-only to full CRUD: FAB opens a create form, tapping a row opens the same form pre-filled for edit, a trash icon confirms-then-deletes. New `src/services/accounts.ts` (moved `Account`/`fetchAccounts` out of `finance.ts`, which was at the file-size ceiling; added `createAccount`/`updateAccount`/`removeAccount`) and `src/components/accounts/AccountForm.tsx`.

## Why
Every other domain (transactions, budgets, debts, categories, recurring) got full CRUD in the initial mobile-parity build pass; accounts was accidentally left view-only. The user flagged it directly: "en la parte de accounts... no está un botón para editar o eliminar".

## How
Confirmed the backend contract by reading `wallets-backend/server/schemas/account_schema.js` + `account_router.js` rather than assuming: `POST /accounts {name,type,currency,balance}`, `PATCH /accounts?id=<int> {name?,currency?}` (query param, not path — and `type` is NOT in the update schema, immutable post-creation), `DELETE /accounts?id=<int>`. Currency enum is VES/USD only (Joi rejects EUR). `AccountForm` hides `type` and `balance` on edit to match: type is immutable per the backend contract, and balance changes go through transactions/adjustments on web (confirmed via `wallets-frontend/src/lib/storage.ts`'s `AccountsStore.upsert`, whose PATCH payload only ever sends `{name, currency}`), never a direct account edit — mobile mirrors that rather than inventing a capability the web doesn't have.

Five other files needed an import fix-up after `Account`/`fetchAccounts` moved out of `finance.ts`: `PayDebtForm.tsx`, `RecurringForm.tsx`, `TransferForm.tsx`, `TransactionForm.tsx`, `RecurringScreen.tsx`, `TransactionsScreen.tsx`.

`npm run typecheck` clean.

## Promoted knowledge
- Account `type` is immutable post-creation (no `type` field in `updateAccountSchema`) — any future account-editing UI must not offer it.
- Account balance is never edited directly on either client; corrections go through a transaction/adjustment. Don't add a balance field to an edit form without checking this first.

## Follow-ups
- [ ] **Bug found in `wallets-frontend`, not fixed here**: `AccountEditorDialog.tsx` (web) offers an EUR option for account currency, but the deployed backend schema (`Joi.string().valid('VES','USD')`) rejects it — a latent client bug, not a capability mobile should replicate. Worth a follow-up fix in `wallets-frontend`.
- [ ] Not verified on-device this session.
