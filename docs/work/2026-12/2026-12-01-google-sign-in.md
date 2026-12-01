# 2026-12-01 — Native Google sign-in on login

## What changed
The login screen's "Google pending" note became a "Continuar con Google" button. It gets a Google ID token natively and exchanges it at `POST auth/google-login` for the app's JWT, stored like the email login. Story: `docs/stories/google-sign-in/001-google-login.md`.

## Why
Parity with the web frontend's Google login; the backend endpoint already existed.

## How
Dependency `@react-native-google-signin/google-signin` (original API, no Firebase). `src/lib/googleIdToken.ts` configures it with `webClientId` = `EXPO_PUBLIC_GOOGLE_CLIENT_ID` (the **web** client ID, so the token's audience matches what the backend verifies — no backend change) and signs out of Google right after, so the chooser appears every time. `src/hooks/useGoogleLogin.ts` maps errors (cancel silent, DEVELOPER_ERROR "10", Play Services, 401). `AuthContext` gained `loginWithGoogle`, sharing a `startSession` with `login`. `scripts/build-android-apk.ps1` got `-GoogleClientId` (defaults to the web client ID) because the clean worktree has no `.env`.

Config plugin **not** added to `app.json`: without options it runs the Firebase setup (google-services Gradle plugin), and with options it requires `iosUrlScheme`, which needs an iOS OAuth client we don't have. Android autolinking needs no plugin. When iOS ships: add `["@react-native-google-signin/google-signin", { "iosUrlScheme": "com.googleusercontent.apps.<ios-client-id>" }]`.

## Promoted knowledge
`README.md` § Environment (web client ID, needs a native build, SHA-1 registration); `AGENTS.md` Stack table (Auth row).

## Follow-ups
- [ ] Register the Android OAuth client (package `com.platica.app` + SHA-1 of the key that signs the APK) in Google Cloud; until then the button shows "not configured".
- [ ] Not verified on a device yet; needs a fresh native build (new native module).
