# 2026-07-30 — Crew standard scaffolded into platica-app + cross-repo parity rule

## What changed

`AGENTS.md` went from a three-line stub (only the Expo-versioned-docs note) to the full crew standard, adapted to this repo: interoperability contract, rule precedence, project, stack table, architecture rules, code-quality rules, folder layout, common commands, documentation map, communication register, role activation with the complete alias table, role ownership map and agent rules. The Expo SDK 57 note was preserved as its own section at the top. A new **Cross-repo parity rule (MANDATORY)** section was added, worded identically in `wallets-frontend`, `wallets-backend` and this repo.

## Why

The `ALIAS:` prefix (`SYS:`, `UX:`, …) only activates a role when the activation protocol is present in the file the session reads. This repo had the surrounding scaffold (`docs/`, `standards/code-quality.md`, `crew.json`, the delivery-circuit guide) but not the protocol, so the mobile repo behaved differently from its two siblings. The immediate trigger was the owner's durable rule that every epic built in the web frontend must also be built here — a rule that needs a documented home in all three repos.

## How

`wallets-frontend/AGENTS.md` was used as the canonical template. Generic crew content (role activation, alias table, composition rules, "Consult, don't defer", ownership-map placeholders, communication register) was copied verbatim so it cannot drift between repos. Project-specific sections were rewritten from the actual code, not assumed: stack from `package.json` (Expo SDK 57, RN 0.86, React 19.2, expo-router, TypeScript 6, i18next es/en/de, expo-secure-store), UI approach from `src/components/ui` and `src/theme` (hand-rolled primitives on RN core + `StyleSheet` and theme tokens — no component kit, no Tailwind), and the layered flow from the real structure: thin `app/` routes → `src/screens` → `src/hooks` (`useRemoteData`) → `src/services` (single API surface in `api.ts`) → `src/components`.

`standards/code-quality.md` was already present and byte-identical to the web repo's, so nothing was created there. `docs/decisions/` and `docs/work/` also already existed with the sibling repos' README format; no scaffolding was needed.

No application source code was touched.

## Promoted knowledge

- `AGENTS.md` — now the canonical agent context for this repo (stack, architecture rules, role activation, parity rule).
- The Expo SDK 57 versioned-docs instruction, previously the whole file, is now a titled section inside it.

## Follow-ups

- [ ] `docs/INDEX.md` routes "Understand the project" to `spec.md`, which does not exist in this repo — `DOC` should either write it or repoint the row to `README.md`.
- [ ] Role ownership map still holds placeholder rows; the agent asks once and records the answer on first use.
