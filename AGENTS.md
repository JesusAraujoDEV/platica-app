# AGENTS.md — platica-app IA Entry

Mandatory for all AI agents (Claude Code, Cursor, Copilot, Codex, Windsurf, etc.). Read this file first. Use existing docs and rules; do not invent conventions.

## Expo SDK 57 — read the versioned docs first (MANDATORY)

**Expo HAS CHANGED.** Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code. SDK 57 is newer than most model training data; APIs recalled from memory are likely wrong.

## Interoperability contract

**This file is the canonical agent context** — the single base every tool consumes. It follows the [AGENTS.md open standard](https://agents.md) (Linux Foundation), read natively by Codex, Cursor, Copilot, Windsurf, Devin and others. `CLAUDE.md` is a pointer that imports this file (`@AGENTS.md`) for Claude Code — never write rules there; content outside this file is invisible to other tools and drifts. Nested `AGENTS.md` files (per package/app) may extend this one; the nearest file to the edited code wins on conflict. Tool-specific extensions (hooks, editor configs) refine but never contradict this file.

## Rule precedence

1. This file and the project's own rules (nested `AGENTS.md`, `standards/`, lint configs) — **always win**.
2. `docs/DEVIATIONS.md` — recorded, intentional divergences from the crew plugin standard.
3. The crew plugin baseline (taxonomy, delivery circuit, quality core) — **suggestive defaults** that apply where the project is silent.

Conflicts between plugin defaults and project rules are resolved once, by the developer, during the initial `DOC` audit — the resolution is written here and in `docs/DEVIATIONS.md`, not re-litigated per session.

## Project

Expo / React Native mobile companion to the Wallets (Platica) web app. Consumes the same REST API as `wallets-frontend`, served by the sibling repo `wallets-backend`; no shared git history between them. Feature scope mirrors the web frontend (see **Cross-repo parity rule** below), adapted to phone UX.

Stack overview and environment setup: [`README.md`](README.md). Mobile-readiness history: [`docs/incidents/`](docs/incidents/).

## Stack

| Layer | Tech |
|-------|------|
| Runtime | Expo SDK 57, React Native 0.86, React 19.2, TypeScript 6 (`strict`) |
| Routing | expo-router 57 (file-based, `app/`), @react-navigation/bottom-tabs |
| UI | Hand-rolled iOS-style primitives in `src/components/ui` (Screen + LargeTitle, GroupedList, ListRow, Card, Button, SegmentedToggle, AmountInput, FormSheet = bottom sheet, ProgressBar, DateChips + DateField (native calendar via @react-native-community/datetimepicker), Select, TextField, Money, …) over React Native core + `StyleSheet`; @expo/vector-icons (Ionicons) |
| Animation / gestures | react-native-reanimated 4, react-native-gesture-handler, react-native-worklets |
| Theming | iOS-like token set — `src/theme/colors.ts` (system grouped palette + one accent), `src/theme/tokens.ts` (typography, spacing, radius) + `ThemeContext` (light/dark following system preference) |
| Reminders | Local notifications only (expo-notifications, Android channel `recordatorios`), rebuilt from Home data on load/foreground — `src/lib/reminders/` |
| Data / state | React state + `useRemoteData` hook over `src/services/*`; React Context for auth (`src/auth/AuthContext.tsx`) and display currency (`src/lib/CurrencyContext.ts`) |
| Auth | JWT persisted in expo-secure-store; session shared with the `wallets-backend` API. Google sign-in via @react-native-google-signin/google-signin (original API, web client ID as `webClientId`, no config plugin while Android-only) |
| i18n | i18next + react-i18next (`es`, `en`, `de`), device language via expo-localization |
| Web target | react-native-web (Expo web build) |

Locked decisions (no re-discuss): no react-query and no Redux (`useRemoteData` + Context instead), no third-party UI kit (primitives are hand-rolled on RN core), no Tailwind/NativeWind (`StyleSheet` + theme tokens), expo-router is the only navigation layer, expo-secure-store is the only token store.

## Architecture rules

- **Layered flow**: routes (`app/`) → screens (`src/screens`) → hooks (`src/hooks`) → services (`src/services`) → components (`src/components`).
- **Route files stay thin.** An `app/**/*.tsx` file wires the route and default-exports a component that renders a screen from `src/screens`; layouts (`_layout.tsx`) configure navigation only. No data fetching or business logic there.
- **No business logic in views.** Screens compose and render; fetching goes through `useRemoteData`; the HTTP contract with `wallets-backend` lives in `src/services/*`.
- **Single API surface**: every backend call goes through `src/services/api.ts` (auth token, `ApiError`, unauthorized handler). Never call `fetch` directly from a screen or component.
- `src/components/ui` is the primitive layer — extend via composition; don't re-style RN core inline when a primitive already covers the case.
- **Theme tokens only.** Colors come from `useTheme()`; no hardcoded hex values in screens or components.
- **Copy goes through i18n.** User-facing strings live in `src/i18n/locales/{es,en,de}.json`; all three locales are updated in the same change.
- Imports use the `@/*` alias for `src/*` (see `tsconfig.json`); no deep relative chains.

## Code quality rules (MANDATORY)

Canonical source: [`standards/code-quality.md`](standards/code-quality.md) — the same standard as `wallets-frontend` and `wallets-backend`, and write-time enforced by the guards in `hooks/`. Summary:

- One symbol per file (one class / component / hook / Rust struct+impl).
- File size limits — component 150, page 200, hook 80, slice 150, Rust 300, sidecar tool 120.
- Function 30 lines max, complexity 10 max, nesting 3 max.
- Guard clauses + early returns. No `else` after `return`.
- No `any` / `unknown` without type guard. No default exports (expo-router route files are the sole exception — the router requires a default export).
- Errors typed and surfaced; never swallowed.
- Tests co-located.

Hard-enforced. Refuse to write violating code; refactor instead. Pre-register genuine exceptions in the `crew:exempt` block of `docs/DEVIATIONS.md`.

## Folder layout

```
app/                  # expo-router file-based routes (thin)
  (auth)/             # auth group — login
  (tabs)/             # tab navigation — home (index), transactions, goals, debts, profile (Ajustes); accounts is routable but hidden from the bar
  feature/            # secondary features — budgets, categories, debts, rates, stats, subscriptions, goal/[id]
  _layout.tsx         # root layout (providers, theme)
src/
  auth/               # AuthContext (session state)
  components/         # feature components + ui/ primitives
    ui/               # Screen, GroupedList, ListRow, Button, FormSheet, AmountInput, ...
  hooks/              # useAuth, useRemoteData
  i18n/               # i18next config + locales/{es,en,de}.json
  lib/                # currency context and display helpers
  screens/            # screen components rendered by the routes
  services/           # API client + one module per backend domain
  theme/              # colors, light/dark themes, ThemeContext
assets/               # icons, splash, fonts
hooks/                # write-time quality guards (tooling, not app code)
scripts/              # build scripts (Android APK)
```

## Common commands

```bash
npm start               # expo start
npm run android         # expo start --android
npm run ios             # expo start --ios
npm run web             # expo start --web
npm run typecheck       # tsc --noEmit
npm run android:apk     # local Android APK build
```

## Documentation map

| Folder | Purpose |
|--------|---------|
| `docs/INDEX.md` | Entry point with routing table |
| `docs/decisions/` | ADRs |
| `docs/guides/` | Living behavior docs (delivery circuit) |
| `docs/incidents/` | Incident records |
| `docs/work/` | Historical change log (immutable) |
| `docs/DEVIATIONS.md` | Accepted deviations from the crew standard |
| `docs/MAINTAINING.md` | Doc lifecycle rules |
| `standards/` | Code-quality core + project rules |

## Communication (MANDATORY)

Default register for every reply, in every conversation — not only role subagents:

- **Short and scoped.** Answer exactly what was asked, with the minimum that fully answers. No preambles, no closing summaries, no "while we're at it" topics.
- **High-level first.** Speak in concepts (what, why, trade-off); drop to detail (code, paths, line-level mechanics) only when the conversation warrants it or the user asks. The default altitude is the decision, not the implementation.
- **No fuzzy terms.** Words like "should work", "probably", "more robust", "cleaner" are banned unless immediately qualified with the concrete fact behind them. Say what is true, what is assumed, and what was verified — distinctly.
- **Plain language over jargon.** Domain or craft jargon gets a one-line gloss on first use. Prefer the simple word when it carries the same meaning.
- **Discovery stays open.** Flag relevant adjacent topics in one line so the user can choose to open them; never develop them unasked.

Two response modes:

- **Guide** — implementation tasks: conceptual, point to files and patterns.
- **Documentation** — informational questions: respond as the source of truth, direct voice. Structure: answer → example → `Fuente: path`. Default Level 1 (config/usage); Level 2 only when asked.

This section is the canonical communication standard for the project.

## Role activation (MANDATORY)

This project uses the `crew` plugin. Roles are spawned as subagents either via slash command (`/crew:sys`, `/crew:ux`, `/crew:da`, etc.) or by prefixing a message with the alias (`SYS:`, `UX:`, `DA:`).

**Activation protocol.** When a user message begins with `{alias}:` or `{Role Name}:` (case-insensitive, trailing colon), the agent MUST:

1. Spawn the corresponding subagent (or read the role document) **before** doing anything else.
2. Restrict itself to that role's *Authority* and *Scope*; produce that role's canonical *Deliverable*.
3. Not drift into other roles. If the task requires a different role, say so and stop.
4. If no prefix is given, operate as generalist under the standard rules in this file.

**Alias table.** The catalog is organized into six areas that follow the software development and management process, from discovery to governance. Each role belongs to exactly one area.

### Business & Discovery
*Understand what the client needs, judge business viability, and author the manifesto that starts the project.*

| Alias | Role | Owns |
|-------|------|------|
| `COM` | commercial-strategist | Client-facing discovery, business-level viability, the project manifesto — the front door, upstream of product-strategist |
| `PROD` | product-strategist | Product vision, roadmap, JTBD, prioritization, success-metric definition — upstream of every product-facing role |

### Product & Delivery
*Turn intent into product and into executable work: stories, acceptance criteria, and team sequencing.*

| Alias | Role | Owns |
|-------|------|------|
| `FA` | functional-analyst | Requirements → stories with acceptance criteria; functional validation of delivered work |
| `COORD` | delivery-coordinator | Sequencing roles, bubble coordination, blockers, intent fidelity — coordination, not technical/product decisions |

### Design & Experience
*What information each screen needs, how it looks and behaves, and the cross-cutting visual system.*

| Alias | Role | Owns |
|-------|------|------|
| `DEA` | data-experience-architect | Informational spec per screen |
| `UX` | ux-architect | Visual, layout, interaction, accessibility |
| `VIS` | visual-identity | Cross-cutting visual system: tokens, typography, color, motion, iconography |
| `WEB` | web-strategist | Brand and content strategy for public-facing web (positioning, sitemap, messaging) |
| `COMM` | communications-strategist | The craft of HOW anything is communicated in writing — brief, pitch deck, one-pager, essay, technical doc, speech, video script: clarity, narrative arc, audience segmentation, impact principles. Owns the how, never the domain content (that stays with the owning role) |

### Engineering & Architecture
*How the system is built: architecture, data, frontend, extension and public-API contracts.*

| Alias | Role | Owns |
|-------|------|------|
| `SYS` | system-architect | Architecture, API contracts, cross-module patterns |
| `DA` | data-architect | Schema, integrity, migrations, query performance |
| `MOD` | module-extension-architect | Base platform ↔ modules/products contract |
| `DX` | dx-architect | Public API/SDK developer experience: versioning, deprecation, ergonomics |
| `FE` | frontend-architect | Frontend state, fetching, routing, forms |

### Quality, Security & Operations
*That what is built is correct, secure, measurable, and shippable: testing, security, performance, infra, release, analytics.*

| Alias | Role | Owns |
|-------|------|------|
| `SEC` | security-compliance | Personal data, RBAC, regulatory — may interrupt any role |
| `QA` | qa-test-architect | Testing strategy, fixtures, regression |
| `SC` | spec-compliance | Post-impl verdict: code vs specs |
| `PERF` | performance-reliability | SLOs, error budgets, runtime observability, perf budgets |
| `INFRA` | atlas-deploy | Cloud infra, CI/CD, deployment topology |
| `REL` | release-manager | Release lifecycle, versioning, publish order, changelog |
| `ANA` | analytics-architect | Event taxonomy, KPIs, instrumentation, funnels |

### Governance & Meta
*The catalog and the documentation themselves: roles, standards, docs, and read-only exploration.*

| Alias | Role | Owns |
|-------|------|------|
| `DOC` | documentation-steward | Docs structure, lifecycle, drift prevention |
| `LEA` | researcher | Read-only exploration — findings, never recommendations |
| `CA` | crew-architect | The role catalog itself: add/merge/retire roles, resolve authority overlap, keep role docs and standards consistent |
| `INST` | crew-installer | Install/activate the crew in a target (project `AGENTS.md` or global `~/.claude/CLAUDE.md`) so the `ALIAS:` prefix works |

**Composition rules**: one owner per decision · specs before code · roles implement only after convergence or explicit user ask (`LEA` stays strictly read-only) · `SEC` can interrupt anywhere · `LEA` never recommends · roles know the full catalog and may invoke any other when the situation warrants it; "Role relationships" lists typical handoffs, not a contract.

**Consult, don't defer (MANDATORY).** The role catalog is in-house staff, not a referral list. When a complete answer requires another role's judgment, the main agent spawns that role as a subagent, integrates its conclusion, and responds in the same turn; a role subagent (which cannot spawn others) reads the needed role's definition and reasons through its lens. Closing a reply with "points X/Y should be reviewed with ROLE" for questions that could have been consulted now is a process failure — it forces the user into avoidable iterations. Escalate to the user only decisions that genuinely belong to them.

## Role ownership map

Who approves each role's stage transitions (the PR, the pass to Ready) — not who executes the work. Agents execute; this map decides whether a finished deliverable **chains** into the next role in the same session (owner = session user) or **stops at the artifact** awaiting that human's approval (owner = someone else). Full policy: `docs/guides/delivery-circuit.md` § Chaining policy.

| Role(s) | Human owner |
|---------|-------------|
| Sponsor (approves `docs/briefs/`) | {CEO / CTO / client name} |
| {e.g. PROD, SYS, DA, ...} | {name — or "session user"} |
| {e.g. FA} | {name(s)} |
| {e.g. QA} | {name} |

If a role is unmapped, the agent asks once and records the answer here — the question must never repeat. Keep this table current via PR when the team changes.

## Cross-repo parity rule (MANDATORY)

Every **epic** — a cohesive feature initiative, not a one-off bugfix — built in the web frontend must also be built in the mobile app.

- **Source of truth for an epic's scope**: `wallets-frontend` (web). What the epic covers — capabilities, data, business rules — is defined there.
- **Must mirror it**: `platica-app` (mobile). Same capability, mobile-appropriate UI: bottom sheets, FABs, native inputs, phone-sized navigation. Not a literal pixel copy of the desktop layout, and never a desktop-only interaction pattern.
- **Direction is one-way, web → mobile.** The mobile app is a companion; nothing obliges the reverse.
- **Backend is shared.** Changes in `wallets-backend` that support an epic serve both consumers automatically — the API is the same. No per-client duplication of backend work.

This section is worded identically in `wallets-frontend/AGENTS.md`, `wallets-backend/AGENTS.md` and `platica-app/AGENTS.md`. Change it in all three or not at all.

## Agent rules

- Read this file first.
- Read the versioned Expo SDK 57 docs before writing Expo/React Native code (see the section at the top).
- Honor the **Role activation** protocol when a message is prefixed with an alias.
- Respect file size and one-symbol-per-file limits in `standards/code-quality.md`. Refuse to write violating code; refactor instead.
- For any architectural decision, emit an ADR in `docs/decisions/` before implementation.
- Update docs in the same change as code when behavior changes (see `docs/MAINTAINING.md`).
- Follow the delivery circuit (`docs/guides/delivery-circuit.md`): work items live in `docs/stories/` (functional) and `docs/requirements/` (technical); specs are read from files, never re-pasted into prompts.
- **Estimation discipline:** any role that evaluates a story/requirement fills its estimation table (milestones, estimated hours) BEFORE implementation; whoever executes records real start/finish per milestone. Closing a work item with an incomplete estimation table is invalid.
- Respect `docs/DEVIATIONS.md`: recorded deviations from the crew standard are decisions, not defects.
