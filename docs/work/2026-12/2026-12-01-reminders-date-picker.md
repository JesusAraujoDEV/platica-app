# 2026-12-01 — Local reminders and native date picker

## What changed
Added local reminders (no server push) for fixed payments (2 days before, 09:00) and savings-goal contributions (on the date, 09:00), a "Recordatorios" switch in Ajustes, and tap-to-open routing. Replaced typed YYYY-MM-DD dates with the native calendar: new `DateField` primitive (per-platform files) and "Otra fecha" in `DateChips`; goal target date, transfer and debt payment now use them too. Story: `docs/stories/ios-redesign/002-reminders-and-date-picker.md`.

## Why
The target user is non-technical: she should not have to remember payment days or type dates in ISO format.

## How
`src/lib/reminders/`: `pickReminders` (pure date selection, checked by `pickReminders.check.ts` via `npx tsx`), `syncReminders` (serialized cancel-all-and-rebuild), `notificationPermission` (Android channel `recordatorios`, permission), `askPermissionOnce` (one explanation, then OS dialog), `remindersSetting` (expo-secure-store, same as the currency preference). Home calls `useReminders(data)`; `loadHome` now also returns `fixed` (all active expense recurrences) so reminders reuse Home's fixed-payment filter. The root layout calls `useNotificationRouting`. Deps: `expo-notifications` (plugin in app.json), `@react-native-community/datetimepicker`.

## Promoted knowledge
`AGENTS.md` Stack table (UI primitives, reminders row).

## Follow-ups
- [ ] Reminders only refresh when the app is opened; a background task or server push would remove the 30-day ceiling.
- [ ] Debt due date and recurring next date (`DebtForm`, `RecurringForm`) are still typed YYYY-MM-DD.
- [ ] Needs a fresh native build (new native modules); not verified on a device yet.
