# 2026-07-30 — Rate calculator on the Rates screen

## What changed
New `RateCalculator.tsx` mounted on `RatesScreen.tsx` between the current-rate card and the history section: an amount `TextField` + "from currency" `Select` (VES/USD/EUR/USDT), recomputing the other three currencies live on every keystroke, no submit button.

## Why
The user wants to convert an amount between Bs and USD/EUR/USDT on demand. First epic built under the new cross-repo parity rule — the web frontend got the same feature (`wallets-frontend/src/components/RateCalculator.tsx`) in the same pass; this is its mobile mirror, phone-native controls instead of desktop inputs.

## How
Takes the already-loaded `RateSnapshot` from the shared `useCurrentRate()` context (no second fetch) and reuses `convertUsdToDisplay`/the VES-cross-rate math already used by `Money.tsx` — no second implementation of the conversion logic. Sits flat in `src/components/` (no `rates/` subdirectory — unlike `budgets/`/`debts/`, this is a single component, not a multi-file feature). `npm run typecheck` clean; i18n key set (`rates.calculator.*`) verified identical across es/en/de.

## Promoted knowledge
None new — reuses the existing conversion primitives; no new architecture.

## Follow-ups
- [ ] Not verified on-device this session.
