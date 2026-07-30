# 2026-07-30 — Fix RateProvider stuck at null rate (auth race on cold start)

## What changed
`RateProvider` (`src/services/rates.ts`) now re-fires its `fetchCurrentRate()` request whenever `useAuth().status` becomes `"authenticated"`, in addition to its original fetch-on-mount.

## Why
The user reported the rate calculator on the Rates screen stuck forever on "Loading rate…", never converting an entered amount. Root cause: `RateProvider` is nested inside `AuthProvider` in `app/_layout.tsx` and fires its single `useRemoteData(fetchCurrentRate)` fetch the instant it mounts — before `AuthProvider` finishes restoring the token from `expo-secure-store` (async). `GET /exchange-rates/current` requires auth (`router.use(protect)` in `wallets-backend`), so that first request goes out with no `Authorization` header, gets a 401, and — with no retry-on-focus or retry-on-auth-change — `rate` stayed `null` for the rest of the app session, even after the user was confirmed logged in.

This silently affected more than the calculator: `Money.tsx` reads the same shared `useCurrentRate()` context, and `convertUsdToDisplay` falls back to the raw USD amount when `rate` is `null` — so every `<Money>` display anywhere in the app was showing un-converted USD amounts (with the € or ₮ symbol) whenever the user had EUR or USDT selected as display currency, with no visible error.

## How
Root-cause fix at the provider (not a per-screen workaround): `RateProvider` now calls `useAuth()` and re-triggers `reload()` whenever `status` transitions to `"authenticated"` — covers both cold start (after the stored token resolves) and a fresh login. The original mount-time fetch is left in place (harmless if it 401s; the auth-triggered reload supersedes it). `npm run typecheck` clean.

## Promoted knowledge
Any future provider that fetches an authenticated endpoint on mount, nested inside `AuthProvider`, must gate/re-trigger on `useAuth().status === "authenticated"` rather than assuming the token is already attached by the time it mounts — `AuthProvider`'s token restore is async and does not block child mounting.

## Follow-ups
- [ ] Not verified on-device this session — the user will confirm after the next APK install.
