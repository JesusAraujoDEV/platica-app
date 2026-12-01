# 2026-12-01 — "Una sola vez" frequency in fixed payments (0.6.3)

## What changed
`RecurringForm` offers `once`; `RecurringScreen` shows "Completada" for inactive `once` rows; es/en/de keys `recurring.frequency_once`, `recurring.completed`. Version 0.6.3 (`package.json` + `package-lock.json`, which had drifted at 0.6.1).

## Why
Story [`stories/one-time-payments/001-once-frequency-mobile.md`](../../stories/one-time-payments/001-once-frequency-mobile.md); parity with `wallets-frontend` one-time-payments/001.

## How
- Home `fixedPayments` and `pickReminders` key on `is_active` + `next_date`, so active `once` rows are included with no logic change; the backend deactivates them after their date so they never repeat.
- `pickReminders.check.ts` gains a `once` case.

## Promoted knowledge
None.

## Follow-ups
- [ ] `daily` is offered in the select but rejected by the backend Joi schema (pre-existing, same as web).
