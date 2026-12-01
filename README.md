# Platica App

Personal finance mobile app built with Expo (React Native) + TypeScript.

## Stack

- **Runtime**: Expo SDK 57 / React Native 0.76
- **Navigation**: expo-router (file-based routing)
- **Theming**: Custom dark/light theme following system preference
- **i18n**: i18next (es, en, de) — auto-detects device language
- **Storage**: expo-secure-store (auth tokens)
- **Backend**: Shared wallets-backend API

## Project Structure

```
app/                  # File-based routes (expo-router)
  (auth)/             # Auth group (login)
  (tabs)/             # Main tab navigation (home, transactions, goals, debts, settings)
  _layout.tsx         # Root layout with ThemeProvider
src/
  components/ui/      # iOS-style UI primitives (Screen, GroupedList, ListRow, Button, FormSheet, ...)
  hooks/              # Custom hooks (useAuth)
  i18n/               # i18next config + locale JSONs
  screens/            # Screen components
  services/           # API client, auth service
  theme/              # Colors, light/dark themes, ThemeContext
```

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Environment

Copy `.env.example` to `.env` and configure:
- `EXPO_PUBLIC_API_URL` — backend API base URL
- `EXPO_PUBLIC_GOOGLE_CLIENT_ID` — Google OAuth **web** client ID (same as `wallets-frontend`; the backend verifies the ID token against it). Google sign-in uses a native module, so it needs a dev/release build, not Expo Go; on Android the APK's signing SHA-1 must be registered as an Android OAuth client for `com.platica.app`.
