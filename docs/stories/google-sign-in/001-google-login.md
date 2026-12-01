# 001 — Continue with Google on login

- **Status:** In progress
- **Feature:** google-sign-in ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `main` (uncommitted)
- **Depends on:** Android OAuth client for `com.platica.app` + APK signing SHA-1 registered in Google Cloud (manual, console)

## Narrative

As a user who signs into the web app with Google, I want a "Continuar con Google" button on the mobile login, so that I can enter with the same account without a password.

## Acceptance criteria

1. The login screen shows "Continuar con Google" below "Iniciar sesión" (no more "Google pending" note).
2. Tapping it opens the phone's Google account chooser; picking an account signs in and lands on Inicio, with the session kept after restarting the app (same as email login).
3. A Google account with no Platica user creates one (backend behavior) and signs in.
4. Closing the account chooser without picking does nothing: no error is shown.
5. Each sign-in shows the account chooser again (the app does not silently reuse the last Google account).
6. Errors are shown in words, in es/en/de: build without Google configured ("no está configurado en esta versión"), missing/old Google Play Services, Google token rejected by the server, any other failure.
7. While Google sign-in runs, the email/password form is disabled and the button shows a spinner.

## Edge cases

- APK signed with a key whose SHA-1 is not registered → Android returns DEVELOPER_ERROR → "not configured" message.
- `EXPO_PUBLIC_GOOGLE_CLIENT_ID` missing or a placeholder → same "not configured" message, without opening Google.
- Expo Go has no native Google module → only dev/release builds support it.
- Web build: out of scope (the web frontend has its own Google login).

## Test scenarios

- **Sign in with an existing Google account**
  - **Steps:** install the release APK → Login → Continuar con Google → pick the account already used on the web app.
  - **Data:** a Google account whose email already exists as a Platica user.
  - **Expected result:** Inicio opens with that user's data; reopening the app keeps the session.
- **Cancel the chooser**
  - **Steps:** Login → Continuar con Google → back button on the chooser.
  - **Expected result:** back on Login, no error text.

## Out of scope

- iOS (no iOS OAuth client / URL scheme yet).
- Google sign-up from a separate register screen (the app has none).
- Linking/unlinking Google from Ajustes.

## Open questions

- None.

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Dependency + config-plugin decision | 0.25 | 2026-12-01 | 2026-12-01 | 0.25 | |
| Token helper, hook, AuthContext, Login button, i18n | 0.5 | 2026-12-01 | 2026-12-01 | 0.5 | |
| APK script, env, typecheck, Android export, docs | 0.25 | 2026-12-01 | 2026-12-01 | 0.25 | Device test pending |
