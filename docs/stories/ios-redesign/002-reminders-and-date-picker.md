# 002 — Local reminders and native date picker

- **Status:** In progress
- **Feature:** ios-redesign ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `feat/ios-redesign`
- **Depends on:** 001 (Home fixed payments, savings goals)

## Narrative

As a non-technical user on Android, I want the phone to remind me before a fixed payment and on the day I should save for a goal, and to pick dates from a calendar instead of typing them, so that I don't forget payments and never have to know what "AAAA-MM-DD" means.

## Acceptance criteria

1. After login, the first time Inicio loads, the app explains reminders once ("¿Te aviso antes de tus pagos?") and only then shows the system permission dialog. "Ahora no" or a system denial turns reminders off; the app never asks again on its own.
2. For each active fixed payment (expense recurrence) the phone shows at 09:00, 2 days before its next date: "En 2 días: {nombre} — {monto}".
3. For each savings goal that is not archived and not completed, the phone shows at 09:00 on its next contribution date: "Hoy toca aportar a «{meta}»: {cuota}".
4. Past dates are skipped; only the next 30 days are scheduled, at most 40 reminders. Reminders are rebuilt every time Inicio loads and when the app returns to the foreground.
5. Ajustes has a "Recordatorios" switch, on by default. Off cancels every scheduled reminder. On asks the system permission if still possible; if notifications are blocked, it explains how to enable them in the phone settings and stays off.
6. Tapping a goal reminder opens that goal; tapping a fixed-payment reminder opens Pagos fijos.
7. Date fields in Nuevo movimiento, Transferencia, Cobrar consulta, Aportar and Pagar deuda offer "Hoy", "Ayer" and "Otra fecha"; "Otra fecha" opens the phone's calendar. The chosen date reads in words ("lunes, 30 de noviembre").
8. The goal target date opens the calendar and does not allow past days.
9. Debt due date and recurring next date also open the calendar (future dates allowed); an optional debt due date can be removed with "Quitar fecha". No date field in the app is typed as YYYY-MM-DD anymore (web build excepted).

## Edge cases

- Recurrence whose next date is overdue or within 2 days → no reminder (it would be in the past).
- Goal with no next contribution date or no installment → no reminder.
- Someone who doesn't open the app for 30+ days stops receiving reminders (they are only rebuilt on open).
- Web build: no reminders; date fields stay typed (the picker library has no web support).

## Test scenarios

- **Fixed payment reminder**
  - **Steps:** create an active "Alquiler de consulta" expense recurrence, 150 $, next date 5 days from today → open Inicio → accept reminders.
  - **Expected result:** a notification "En 2 días: Alquiler de consulta — $ 150,00" arrives at 09:00 three days from today; tapping it opens Pagos fijos.
- **Turn reminders off**
  - **Steps:** Ajustes → Recordatorios off.
  - **Expected result:** no reminder arrives; turning it back on and opening Inicio schedules them again.
- **Pick another date**
  - **Steps:** Inicio → Registrar gasto → Otra fecha → choose the 3rd of this month.
  - **Expected result:** the field reads that date in words and the movement is saved on that day.

Pure date selection check: `npx tsx src/lib/reminders/pickReminders.check.ts`.

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Reminder date selection + check | 0.5 | 2026-12-01 | 2026-12-01 | 0.5 | |
| Scheduling, permission, settings toggle, tap routing | 1.0 | 2026-12-01 | 2026-12-01 | 1.0 | |
| Native date picker (DateField, DateChips, forms) | 0.75 | 2026-12-01 | 2026-12-01 | 0.5 | |
| Typecheck, Android bundle, docs | 0.25 | 2026-12-01 | 2026-12-01 | 0.25 | |
| Remaining typed dates (DebtForm, RecurringForm) | 0.25 | 2026-12-01 | 2026-12-01 | 0.25 | Approved follow-up |
