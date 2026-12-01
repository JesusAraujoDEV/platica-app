# 001 — iOS-style redesign, consultation charge and savings goals

- **Status:** In progress
- **Feature:** ios-redesign ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `feat/ios-redesign`
- **Depends on:** wallets-backend `docs/stories/savings-goals/001` (savings goals API)

## Narrative

As a psychologist with a private practice who uses the app on Android, I want a simple, iPhone-like app where I can record what a patient paid in one step and track savings goals, so that keeping my finances up to date takes seconds.

## Acceptance criteria

1. Tabs are Inicio, Movimientos, Metas, Deudas, Ajustes; light and dark mode follow the phone setting.
2. Inicio shows money per currency (Bs and $ never summed), this month's income vs expenses, fixed payments due in the next 30 days, and up to three savings goals.
3. "Cobrar consulta" on Inicio opens in one tap a sheet where several payments (amount + account) can be added; date defaults to today; category defaults to an income category named like "Consulta".
4. Saving the charge creates one income movement per payment line. If some fail, a message says how many were saved and which failed with the reason; failed lines stay in the sheet to retry.
5. Movimientos lists movements grouped by day ("Hoy", "Ayer", then the date); adding/editing happens in a bottom sheet.
6. Metas lists goals with progress bar and status (Lograda / Al día / Atrasada / Vencida). Creating a goal shows the amount to set aside per period before saving, for "1 a la semana", "2 al mes" or "1 al mes".
7. A goal's detail shows saved amount, progress, suggested installment, next contribution date and contributions; "Aportar" records a contribution; long-press deletes one.
8. Deudas switches between "Por pagar" and "Por cobrar", shows the total pending per currency, and each debt has a Pagar/Cobrar action.
9. There is no separate "Ahorros" screen; savings-goal accounts appear as normal accounts.

## Edge cases

- Savings goals API unavailable → Inicio still loads and shows a notice in the goals section.
- No income category exists → the charge sheet explains how to fix it instead of saving.
- Amounts typed as "80.000", "1.234,56" or "20,5" are read Venezuelan-style.

## Test scenarios

- **Charge a consultation paid in two currencies**
  - **Steps:** Inicio → Cobrar consulta → line 1: 80.000 in a VES cash account → Agregar otro pago → line 2: 20 in a USD Zelle account → Guardar cobro.
  - **Data:** a user with one VES and one USD account and an income category "Consulta".
  - **Expected result:** two income movements dated today appear under "Hoy" in Movimientos; balances on Inicio update.
- **Create a monthly goal**
  - **Steps:** Metas → + → name "Carro", 5000 $, date 2027-06-30, "1 al mes".
  - **Expected result:** before saving, the sheet reads the amount per month and the number of contributions; after saving, the goal appears in the list.

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Design tokens + base components | 1.5 | 2026-12-01 | 2026-12-01 | 1.5 | |
| Home, Movements, Accounts, Debts, Settings | 2.5 | 2026-12-01 | 2026-12-01 | 2.0 | |
| Consultation charge flow | 1.0 | 2026-12-01 | 2026-12-01 | 1.0 | |
| Savings goals service + screens | 1.5 | 2026-12-01 | 2026-12-01 | 1.5 | |
| Typecheck, bundle, docs | 0.5 | 2026-12-01 | 2026-12-01 | 0.5 | |

## Open questions

- None.

## Changes

- 2026-12-01 — "Ahorros" concept replaced by savings goals (owner decision); criterion 9 added.

## Validation

- Pending (needs a device walk-through against the deployed goals API).
