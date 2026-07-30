# 2026-07-30 — Show payment progress percentage on debt rows

## What changed
`DebtRow.tsx` now renders a progress bar + rounded percentage (paid/total) for any debt not yet fully paid, matching the web's debt card exactly.

## Why
User-reported parity gap: the mobile Debts screen showed the remaining amount and due date but no payment progress, unlike the web card (`computeDebtProgress` + a `<Progress>` bar).

## How
Mirrors web's formula precisely (`computeDebtProgress.ts`: `min(paidAmount/totalAmount*100, 100)`), and reuses the exact plain-View progress-bar pattern `BudgetsScreen.tsx` already established in this codebase (`track`/`fill` styles) rather than inventing a new one. Hidden for `status === "paid"` (100% is redundant once the status badge already says paid). `npm run typecheck` clean, file stays at 80 lines (well under the 150-line ceiling).

## Promoted knowledge
None new — reuses the existing progress-bar convention from `BudgetsScreen`.

## Follow-ups
- [ ] Not verified on-device this session.
