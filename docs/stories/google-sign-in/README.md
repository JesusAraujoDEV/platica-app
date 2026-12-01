# google-sign-in

Native "Continuar con Google" on the mobile login, mirroring the web frontend's Google login against the same backend endpoint.

| # | Story | Status |
|---|-------|--------|
| 001 | [Continue with Google on login](001-google-login.md) | In progress |

No backend change: `POST /api/auth/google-login` already verifies ID tokens issued for the web client ID.
