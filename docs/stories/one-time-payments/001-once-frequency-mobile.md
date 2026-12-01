# 001 — One-time option in fixed payments (mobile)

- **Status:** Delivered
- **Feature:** one-time-payments ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `main` (requested directly by the owner; not committed)
- **Depends on:** `wallets-backend` one-time-payments/001; mirrors `wallets-frontend` one-time-payments/001

## Narrative

As a user paying installments on fixed, non-periodic dates, I want each one registered once as a fixed payment so Home lists it, I get the usual reminder 2 days before, and its pending transaction appears on the date — without it repeating.

## Acceptance criteria

1. `RecurringForm` frequency select offers "Una sola vez" / "One time" / "Einmalig" (`once`).
2. The recurring list shows that label; an inactive `once` row reads "Completada" instead of "Pausada".
3. Home "pagos fijos" and local reminders include an active `once` expense (they already key on `is_active` + `next_date`, no frequency filter).
4. App version 0.6.3.

## Test scenarios

- **Installment reminder**
  - **Steps:** Recurrentes → nuevo → 225 USD, "Una sola vez", fecha 2026-12-07 → guardar → Home.
  - **Expected result:** listed in fixed payments; local reminder scheduled 2026-12-05 09:00.
- **Pure logic:** `npx tsx src/lib/reminders/pickReminders.check.ts` (includes a `once` case).

## Out of scope

- Creating a whole installment plan in one form.

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Option + labels + check case + version bump | 0.5 | 2026-12-01 16:18 -04:00 | 2026-12-01 16:21 -04:00 | 0.05 | tsc OK, `expo install --check` up to date, android export OK |

## Open questions

- None.

## Changes

- None.

## Validation

- Pending on-device check against a backend with the `once` change deployed.
