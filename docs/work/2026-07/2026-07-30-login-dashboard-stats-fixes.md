# 2026-07-30 — Login, dashboard totals, and stats NaN fixes

## What changed
- **Login**: `AuthContext.login` now sends the identifier under the `email` body key when it contains "@", `username` otherwise (previously always `username`).
- **Login screen**: password field extracted into a reusable `PasswordField` (show/hide eye toggle); `KeyboardAvoidingView` behavior on Android changed from `undefined` (no adjustment) to `"height"`.
- **Dashboard**: `fetchGlobalBalance` now called with `{month: currentMonthKey()}`; dropped the "Net Balance" card so the three metric cards match the web dashboard exactly.
- **Stats**: `fetchComparativeMoM`/`fetchComparativeMoMIncome` now normalize `categories_comparison[].current_amount/previous_amount` → `.current/.previous` before returning, so `ComparativeCard`'s `<Money amountUsd={c.current}>` gets a real number instead of `undefined`.

## Why
The user reported four concrete bugs after using the freshly-installed app:
1. Logging in with an email always failed ("dice que solo username").
2. Password field had no visibility toggle and was covered by the keyboard on Android while typing.
3. Dashboard showed all-time income/expense/net (14039.67 / 11527.14 / 2512.53) instead of the web's monthly figures (933.14 / 627.63), and had a 4th "Net Balance" card the web doesn't have.
4. Stats screen showed "Cine $NaN.undefined" for every category in "Top changes".

## How
- **Login root cause**: the backend's login schema is `.xor('username', 'email')`, and `username` has a regex rejecting `@` (`El username solo puede contener letras, números, puntos, guiones bajos y guiones`). The web already routes input to the correct field based on shape; mobile always sent it under `username`, so any email-shaped input 400'd before the service layer ever ran a lookup. Confirmed via a safe probe (wrong password, real email) that returned exactly that regex error — not "credenciales inválidas" — proving the request never reached the login service. No backend change needed; fixed at the point where the request is built.
- **Dashboard root cause**: `/summary/balance` scopes income/expense to a date range only when a `month`/`dateFrom`/`dateTo` param is present; omitting it (as before) returns all-time totals. `accounts_total_usd` isn't date-scoped, which is why that one number was already correct and gave a false sense that the endpoint was fine.
- **Stats root cause**: same class of backend/frontend field-name drift documented in the wallets-frontend API contract audit (`docs/work/2026-07-23-api-contract-sync-audit.md`) — the web's comparative components already read `current ?? current_amount`; mobile's service layer had no such fallback.

## Promoted knowledge
Any mobile screen consuming a stats/summary endpoint should double-check the deployed field names against the audit doc referenced above rather than trusting the TS interface alone — several of these endpoints have a documented naming drift from what a naive interface would assume.

## Follow-ups
- [ ] Accounts screen CRUD (add/edit/delete) — being built in a parallel session pass, not covered by this entry.
- [ ] Rate calculator epic — being built in a parallel session pass, not covered by this entry.
- [ ] Not verified live on-device this session (no interactive login/build cycle run); verified via static analysis + `npm run typecheck` (clean) + a safe backend probe for the login root cause.
