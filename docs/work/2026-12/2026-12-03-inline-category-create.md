# 2026-12-03 — Create a category from the picker (v0.6.4)

## What changed
- Category pickers end with a "+ Nueva categoría" row that opens a small dialog (name only). On save the category is created, added to the picker and selected; everything already typed in the form is kept. Backend errors (e.g. duplicate name) show under the name field.
- Applies to: "Nuevo movimiento" (type = current Ingreso/Gasto), consultation charge (Ingreso), budgets (Gasto), recurring payments (no type in that form, so the dialog shows an Ingreso/Gasto toggle).
- New color defaults to `#64748b`, same as the Categories screen form; icon left empty.

## Why
A non-technical user registering a movement had to leave the sheet to create a missing category.

## How
- `Select` gained an optional `footer` action row (`src/components/ui/Select.tsx`).
- `CategorySelect` (`src/components/categories/CategorySelect.tsx`) wraps `Select`: type filter, system-category filter, inline-created list merged until the parent refetches. `QuickCategoryDialog` holds the mini form and calls `createCategory`.
- `RecurringForm` also tracks created categories so `saveDraft` resolves their type.

## Follow-ups
- [ ] Not tested on a device; verified with `tsc`, `expo install --check` and an Android export only.
- [ ] Debt forms keep the plain picker (not in scope).
