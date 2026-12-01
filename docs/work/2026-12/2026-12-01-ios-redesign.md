# 2026-12-01 — iOS-style redesign, consultation charge, savings goals

## What changed
Replaced the visual system with iOS grouped tokens (system palette + one teal accent, SF-like type scale) and new primitives (Screen with collapsing large title, GroupedList/ListRow, AmountInput, ProgressBar, DateChips; FormSheet restyled as the bottom sheet). Rebuilt Home, Movements, Accounts, Debts and Settings; added the "Cobro de consulta" sheet and the savings goals screens and service. Tabs became Inicio / Movimientos / Metas / Deudas / Ajustes; the "Más" tab folded into Ajustes.

## Why
The target user is a non-technical solo practitioner who wanted a dead-simple, iPhone-looking app and a one-step way to record consultation payments split across currencies and methods.

## How
Theme keys kept their names (`primary`, `surface`, …) so untouched screens/forms inherit the new look; new keys added for fills, tertiary label, warning/success, scrim. The charge flow posts one `POST /transactions` per line sequentially (`src/services/consultation.ts`) since there is no batch endpoint. Goal installment preview mirrors the backend schedule rules locally (`src/lib/goalPlan.ts`). Dates use local-calendar helpers (`src/lib/dates.ts`) instead of `toISOString()` (UTC shifted "today" after 8pm in Venezuela).

## Promoted knowledge
`AGENTS.md` (Stack UI/Theming rows, folder layout) and `README.md` updated.

## Follow-ups
- [ ] Secondary screens (Budgets, Categories, Rates, Recurring, Stats, FeatureList, Login) still use the old layout code; they inherit tokens but not Screen/GroupedList.
- [ ] No test runner in the repo; helper checks for goalPlan/parseAmount were run ad hoc, not committed.
- [ ] Contribution reminders (notifications) are a later phase.
