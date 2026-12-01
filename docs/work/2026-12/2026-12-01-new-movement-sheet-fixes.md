# 2026-12-01 — "Nuevo movimiento" sheet fixes (v0.6.2)

## What changed
- Category pickers (movement, consultation charge, recurring, budgets, debts) no longer offer backend system categories ("Ajuste de Balance", "Transferencia", "Comision"). The Categories management screen is unchanged. An existing movement/recurrence that already uses a system category still shows it when edited.
- `FormSheet` header: "Cancelar" stays on one line; the title shrinks and ellipsizes instead.
- Account options drop the trailing " · " when the account has no currency (`src/lib/accountLabel.ts`).
- `Account.allowNegativeBalance` mapped from the API (default `false`); not used in the UI yet.

## Why
The target user opened "Nuevo movimiento" on Android and got stuck: internal categories at the top of the list, a wrapped "Cancela/r" button, and "Efectivo ·".

## How
`Category.isSystem` is mapped in `src/services/categories.ts` (`isSystem` / `is_system`) and filtered at each picker, not in `fetchCategories`, so name lookups for transfer/adjustment movements keep working.

## Follow-ups
- [ ] Not verified on a ~360dp device; checked by layout reasoning only.
